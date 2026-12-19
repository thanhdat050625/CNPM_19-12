import { Injectable, Logger } from '@nestjs/common';
import type { Center } from '../modules/center/models/center.model';
import type { Course } from '../modules/courses/models/course.model';
import { INITIAL_CENTER, INITIAL_COURSES } from './mock-data';

@Injectable()
export class MockDatabaseService {
  private readonly logger = new Logger(MockDatabaseService.name);
  private center: Center;
  private courses: Course[];

  constructor() {
    this.center = { ...INITIAL_CENTER };
    this.courses = INITIAL_COURSES.map((course) => ({ ...course }));
    this.logger.log(
      `Initialized in-memory mock database (1 center, ${this.courses.length} courses)`,
    );
  }

  getCenter(): Center {
    return { ...this.center };
  }

  updateCenter(
    fields: Partial<Pick<Center, 'name' | 'address' | 'phone' | 'email'>>,
  ): Center {
    this.center = {
      ...this.center,
      ...fields,
      updatedAt: new Date().toISOString(),
    };
    return { ...this.center };
  }

  getCourses(): Course[] {
    return this.courses.map((course) => ({ ...course }));
  }

  getCourseCount(): number {
    return this.courses.length;
  }

  findCourseById(id: number): Course | undefined {
    const found = this.courses.find((course) => course.id === id);
    return found ? { ...found } : undefined;
  }

  getNextCourseId(): number {
    if (this.courses.length === 0) return 1;
    return Math.max(...this.courses.map((course) => course.id)) + 1;
  }

  insertCourse(
    data: Pick<
      Course,
      'id' | 'courseName' | 'duration' | 'tuition' | 'description' | 'status'
    >,
  ): Course {
    const now = new Date().toISOString();
    const created: Course = {
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    this.courses.push(created);
    return { ...created };
  }

  updateCourseById(
    targetId: number,
    fields: Partial<
      Pick<
        Course,
        'id' | 'courseName' | 'duration' | 'tuition' | 'description' | 'status'
      >
    >,
  ): Course | undefined {
    const index = this.courses.findIndex((course) => course.id === targetId);
    if (index === -1) return undefined;

    const updated: Course = {
      ...this.courses[index],
      ...fields,
      updatedAt: new Date().toISOString(),
    };
    this.courses[index] = updated;
    return { ...updated };
  }

  deleteCourseById(id: number): Course | undefined {
    const index = this.courses.findIndex((course) => course.id === id);
    if (index === -1) return undefined;

    const [removed] = this.courses.splice(index, 1);
    return { ...removed };
  }
}
