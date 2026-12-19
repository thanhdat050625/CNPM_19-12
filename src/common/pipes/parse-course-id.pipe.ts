import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';
import { Types } from 'mongoose';

export type CourseIdentifier =
  | { kind: 'numeric'; value: number; raw: string }
  | { kind: 'objectId'; value: Types.ObjectId; raw: string };

@Injectable()
export class ParseCourseIdPipe
  implements PipeTransform<string, CourseIdentifier>
{
  transform(rawValue: string): CourseIdentifier {
    const trimmed = rawValue.trim();

    if (/^\d+$/.test(trimmed)) {
      const numericId = Number(trimmed);
      if (numericId >= 1) {
        return { kind: 'numeric', value: numericId, raw: trimmed };
      }
      throw new BadRequestException(
        `Mã khóa học phải là số nguyên dương: ${rawValue}`,
      );
    }

    if (Types.ObjectId.isValid(trimmed)) {
      return {
        kind: 'objectId',
        value: new Types.ObjectId(trimmed),
        raw: trimmed,
      };
    }

    throw new BadRequestException(`Mã khóa học không hợp lệ: ${rawValue}`);
  }
}
