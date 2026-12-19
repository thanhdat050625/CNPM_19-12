import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import type { CourseIdentifier } from '../../../common/pipes/parse-course-id.pipe';
import { Course, CourseDocument } from '../schemas/course.schema';

export interface CourseQueryFilter {
  status?: boolean;
  courseNameRegex?: string;
}

@Injectable()
export class CoursesRepository {
  constructor(
    @InjectModel(Course.name)
    private readonly courseModel: Model<CourseDocument>,
  ) {}

  private buildIdentifierQuery(
    identifier: CourseIdentifier,
  ): Record<string, unknown> {
    if (identifier.kind === 'numeric') {
      return { id: identifier.value };
    }
    return { _id: identifier.value };
  }

  findAll(filter: CourseQueryFilter = {}): Promise<CourseDocument[]> {
    const query: Record<string, unknown> = {};
    if (filter.status !== undefined) {
      query.status = filter.status;
    }
    if (filter.courseNameRegex !== undefined) {
      query.courseName = {
        $regex: filter.courseNameRegex,
        $options: 'i',
      };
    }
    return this.courseModel.find(query).sort({ id: 1 }).exec();
  }

  findByIdentifier(
    identifier: CourseIdentifier,
  ): Promise<CourseDocument | null> {
    return this.courseModel
      .findOne(this.buildIdentifierQuery(identifier))
      .exec();
  }

  async existsByNumericId(
    numericId: number,
    excludeObjectId?: Types.ObjectId,
  ): Promise<boolean> {
    const query: Record<string, unknown> = { id: numericId };
    if (excludeObjectId) {
      query._id = { $ne: excludeObjectId };
    }
    const found = await this.courseModel
      .findOne(query)
      .select('_id')
      .lean()
      .exec();
    return Boolean(found);
  }

  async getNextNumericId(): Promise<number> {
    const lastCourse = await this.courseModel
      .findOne()
      .sort({ id: -1 })
      .select('id')
      .lean()
      .exec();
    return lastCourse ? lastCourse.id + 1 : 1;
  }

  create(payload: Course): Promise<CourseDocument> {
    const created = new this.courseModel(payload);
    return created.save();
  }

  updateByObjectId(
    objectId: Types.ObjectId,
    updateFields: Partial<Course>,
  ): Promise<CourseDocument | null> {
    return this.courseModel
      .findByIdAndUpdate(
        objectId,
        { $set: updateFields },
        { returnDocument: 'after', runValidators: true },
      )
      .exec();
  }

  deleteByIdentifier(
    identifier: CourseIdentifier,
  ): Promise<CourseDocument | null> {
    return this.courseModel
      .findOneAndDelete(this.buildIdentifierQuery(identifier))
      .exec();
  }
}
