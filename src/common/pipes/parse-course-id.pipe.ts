import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseCourseIdPipe implements PipeTransform<unknown, number> {
  transform(rawValue: unknown): number {
    if (typeof rawValue === 'number') {
      if (Number.isSafeInteger(rawValue) && rawValue >= 1) {
        return rawValue;
      }
      throw new BadRequestException(
        'Mã khóa học phải là số nguyên dương hợp lệ',
      );
    }

    const trimmed = String(rawValue ?? '').trim();

    if (/^\d+$/.test(trimmed)) {
      const numericId = Number(trimmed);
      if (Number.isSafeInteger(numericId) && numericId >= 1) {
        return numericId;
      }
      throw new BadRequestException(
        `Mã khóa học phải là số nguyên dương: ${trimmed}`,
      );
    }

    throw new BadRequestException(`Mã khóa học không hợp lệ: ${trimmed}`);
  }
}
