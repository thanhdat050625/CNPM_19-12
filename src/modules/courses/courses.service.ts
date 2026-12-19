import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto';
import { QueryCourseDto } from './dto/query-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import type { Course } from './models/course.model';
import {
  CourseQueryFilter,
  CoursesRepository,
} from './repositories/courses.repository';

@Injectable()
export class CoursesService {
  constructor(private readonly coursesRepository: CoursesRepository) {}

  private resolveStatusFilter(query: QueryCourseDto): boolean | undefined {
    const raw = query.status ?? query.open ?? query.onlyOpen ?? query.isOpen;
    if (raw === undefined || raw.trim() === '') {
      return undefined;
    }

    const normalized = raw.trim().toLowerCase();
    if (['true', '1', 'open'].includes(normalized)) {
      return true;
    }
    if (['false', '0', 'closed'].includes(normalized)) {
      return false;
    }

    throw new BadRequestException(
      `Tham số lọc trạng thái không hợp lệ: "${raw}". Hỗ trợ: true, false, open, closed, 1, 0.`,
    );
  }

  findAll(query: QueryCourseDto) {
    const status = this.resolveStatusFilter(query);
    const filter: CourseQueryFilter = {};
    if (status !== undefined) {
      filter.status = status;
    }

    const items = this.coursesRepository.findAll(filter);
    return {
      total: items.length,
      items,
    };
  }

  search(query: QueryCourseDto) {
    const keyword = (query.name ?? query.q ?? '').trim();
    const status = this.resolveStatusFilter(query);
    const filter: CourseQueryFilter = {};

    if (keyword) {
      filter.keyword = keyword;
    }
    if (status !== undefined) {
      filter.status = status;
    }

    const items = this.coursesRepository.findAll(filter);
    if (items.length === 0) {
      return {
        keyword,
        total: 0,
        message: keyword
          ? `Không tìm thấy khóa học nào phù hợp với từ khóa "${keyword}"`
          : 'Không tìm thấy khóa học nào phù hợp',
        items: [],
      };
    }

    return {
      keyword,
      total: items.length,
      items,
    };
  }

  findOne(id: number): Course {
    const course = this.coursesRepository.findById(id);
    if (!course) {
      throw new NotFoundException(`Không tìm thấy khóa học có mã id = ${id}`);
    }
    return course;
  }

  create(dto: CreateCourseDto): Course {
    let courseId = dto.id;
    if (courseId === undefined) {
      courseId = this.coursesRepository.getNextId();
    } else if (this.coursesRepository.existsById(courseId)) {
      throw new ConflictException(
        `Khóa học với mã id = ${courseId} đã tồn tại`,
      );
    }

    return this.coursesRepository.create({
      id: courseId,
      courseName: dto.courseName.trim(),
      duration: dto.duration,
      tuition: dto.tuition,
      description: dto.description.trim(),
      status: dto.status ?? true,
    });
  }

  update(id: number, dto: UpdateCourseDto): Course {
    const current = this.coursesRepository.findById(id);
    if (!current) {
      throw new NotFoundException(`Không tìm thấy khóa học có mã id = ${id}`);
    }

    if (dto.id !== undefined && dto.id !== current.id) {
      if (this.coursesRepository.existsById(dto.id, current.id)) {
        throw new ConflictException(
          `Khóa học với mã id = ${dto.id} đã tồn tại`,
        );
      }
    }

    const updateFields: Partial<
      Pick<
        Course,
        'id' | 'courseName' | 'duration' | 'tuition' | 'description' | 'status'
      >
    > = {};
    if (dto.id !== undefined) updateFields.id = dto.id;
    if (dto.courseName !== undefined) {
      updateFields.courseName = dto.courseName.trim();
    }
    if (dto.duration !== undefined) updateFields.duration = dto.duration;
    if (dto.tuition !== undefined) updateFields.tuition = dto.tuition;
    if (dto.description !== undefined) {
      updateFields.description = dto.description.trim();
    }
    if (dto.status !== undefined) updateFields.status = dto.status;

    if (Object.keys(updateFields).length === 0) {
      return current;
    }

    const updated = this.coursesRepository.updateById(current.id, updateFields);
    if (!updated) {
      throw new NotFoundException(`Không tìm thấy khóa học có mã id = ${id}`);
    }
    return updated;
  }

  remove(id: number): { message: string; deleted: Course } {
    const deleted = this.coursesRepository.deleteById(id);
    if (!deleted) {
      throw new NotFoundException(`Không tìm thấy khóa học có mã id = ${id}`);
    }
    return {
      message: 'Xóa khóa học thành công',
      deleted,
    };
  }
}
