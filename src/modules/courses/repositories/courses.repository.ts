import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../../database/mock-database.service';
import type { Course } from '../models/course.model';

export interface CourseQueryFilter {
  status?: boolean;
  keyword?: string;
}

@Injectable()
export class CoursesRepository {
  constructor(private readonly mockDb: MockDatabaseService) {}

  findAll(filter: CourseQueryFilter = {}): Course[] {
    let items = this.mockDb.getCourses();

    if (filter.status !== undefined) {
      items = items.filter((course) => course.status === filter.status);
    }

    if (filter.keyword !== undefined && filter.keyword.length > 0) {
      const needle = filter.keyword.toLowerCase();
      items = items.filter((course) =>
        course.courseName.toLowerCase().includes(needle),
      );
    }

    return items.sort((a, b) => a.id - b.id);
  }

  findById(id: number): Course | undefined {
    return this.mockDb.findCourseById(id);
  }

  existsById(id: number, excludeId?: number): boolean {
    const existing = this.mockDb.findCourseById(id);
    if (!existing) return false;
    return excludeId === undefined ? true : existing.id !== excludeId;
  }

  getNextId(): number {
    return this.mockDb.getNextCourseId();
  }

  create(
    payload: Pick<
      Course,
      'id' | 'courseName' | 'duration' | 'tuition' | 'description' | 'status'
    >,
  ): Course {
    return this.mockDb.insertCourse(payload);
  }

  updateById(
    targetId: number,
    updateFields: Partial<
      Pick<
        Course,
        'id' | 'courseName' | 'duration' | 'tuition' | 'description' | 'status'
      >
    >,
  ): Course | undefined {
    return this.mockDb.updateCourseById(targetId, updateFields);
  }

  deleteById(id: number): Course | undefined {
    return this.mockDb.deleteCourseById(id);
  }
}
