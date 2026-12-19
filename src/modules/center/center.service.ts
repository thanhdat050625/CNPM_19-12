import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateCenterDto } from './dto/update-center.dto';
import { CenterRepository } from './repositories/center.repository';
import { Center, CenterDocument } from './schemas/center.schema';

@Injectable()
export class CenterService {
  constructor(private readonly centerRepository: CenterRepository) {}

  async getCenterInfo(): Promise<CenterDocument> {
    const center = await this.centerRepository.findPrimary();
    if (!center) {
      throw new NotFoundException('Không tìm thấy thông tin trung tâm');
    }
    return center;
  }

  async updateCenterInfo(dto: UpdateCenterDto): Promise<CenterDocument> {
    const updateFields: Partial<Center> = {};
    if (dto.name !== undefined) updateFields.name = dto.name.trim();
    if (dto.address !== undefined) updateFields.address = dto.address.trim();
    if (dto.phone !== undefined) updateFields.phone = dto.phone.trim();
    if (dto.email !== undefined) updateFields.email = dto.email.trim();

    if (Object.keys(updateFields).length === 0) {
      return this.getCenterInfo();
    }

    const updated = await this.centerRepository.updatePrimary(updateFields);
    if (!updated) {
      throw new NotFoundException('Không tìm thấy thông tin trung tâm');
    }
    return updated;
  }
}
