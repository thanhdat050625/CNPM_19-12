import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { CourseIdentifier } from '../../common/pipes/parse-course-id.pipe';
import { CreateCourseDto } from './dto/create-course.dto';
import { QueryCourseDto } from './dto/query-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';
import {
  CourseQueryFilter,
  CoursesRepository,
} from './repositories/courses.repository';
import { Course, CourseDocument } from './schemas/course.schema';

@Injectable()
export class CoursesService {
  constructor(private readonly coursesRepository: CoursesRepository) {}

  private escapeRegex(text: string): string {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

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

  private handleDuplicateError(error: unknown, courseId?: number): never {
    const err = error as { code?: number };
    if (err?.code === 11000) {
      throw new ConflictException(
        `Khóa học với mã id = ${courseId ?? ''} đã tồn tại`,
      );
    }
    throw error;
  }

  async findAll(query: QueryCourseDto) {
    const status = this.resolveStatusFilter(query);
    const filter: CourseQueryFilter = {};
    if (status !== undefined) {
      filter.status = status;
    }

    const items = await this.coursesRepository.findAll(filter);
    return {
      total: items.length,
      items,
    };
  }

  async search(query: QueryCourseDto) {
    const keyword = (query.name ?? query.q ?? '').trim();
    const status = this.resolveStatusFilter(query);
    const filter: CourseQueryFilter = {};

    if (keyword) {
      filter.courseNameRegex = this.escapeRegex(keyword);
    }
    if (status !== undefined) {
      filter.status = status;
    }

    const items = await this.coursesRepository.findAll(filter);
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

  async findOne(identifier: CourseIdentifier): Promise<CourseDocument> {
    const course = await this.coursesRepository.findByIdentifier(identifier);
    if (!course) {
      throw new NotFoundException(
        `Không tìm thấy khóa học có mã id = ${identifier.raw}`,
      );
    }
    return course;
  }

  async create(dto: CreateCourseDto): Promise<CourseDocument> {
    let courseId = dto.id;
    if (courseId === undefined) {
      courseId = await this.coursesRepository.getNextNumericId();
    } else {
      const exists = await this.coursesRepository.existsByNumericId(courseId);
      if (exists) {
        throw new ConflictException(
          `Khóa học với mã id = ${courseId} đã tồn tại`,
        );
      }
    }

    try {
      return await this.coursesRepository.create({
        id: courseId,
        courseName: dto.courseName.trim(),
        duration: dto.duration,
        tuition: dto.tuition,
        description: dto.description.trim(),
        status: dto.status ?? true,
      });
    } catch (error) {
      this.handleDuplicateError(error, courseId);
    }
  }

  async update(
    identifier: CourseIdentifier,
    dto: UpdateCourseDto,
  ): Promise<CourseDocument> {
    const current = await this.coursesRepository.findByIdentifier(identifier);
    if (!current) {
      throw new NotFoundException(
        `Không tìm thấy khóa học có mã id = ${identifier.raw}`,
      );
    }

    if (dto.id !== undefined && dto.id !== current.id) {
      const duplicate = await this.coursesRepository.existsByNumericId(
        dto.id,
        current._id,
      );
      if (duplicate) {
        throw new ConflictException(
          `Khóa học với mã id = ${dto.id} đã tồn tại`,
        );
      }
    }

    const updateFields: Partial<Course> = {};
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

    try {
      const updated = await this.coursesRepository.updateByObjectId(
        current._id,
        updateFields,
      );
      if (!updated) {
        throw new NotFoundException(
          `Không tìm thấy khóa học có mã id = ${identifier.raw}`,
        );
      }
      return updated;
    } catch (error) {
      this.handleDuplicateError(error, dto.id);
    }
  }

  async remove(
    identifier: CourseIdentifier,
  ): Promise<{ message: string; deleted: CourseDocument }> {
    const deleted = await this.coursesRepository.deleteByIdentifier(identifier);
    if (!deleted) {
      throw new NotFoundException(
        `Không tìm thấy khóa học có mã id = ${identifier.raw}`,
      );
    }
    return {
      message: 'Xóa khóa học thành công',
      deleted,
    };
  }
}
