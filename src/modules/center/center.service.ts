import { Injectable } from '@nestjs/common';
import { UpdateCenterDto } from './dto/update-center.dto';
import type { Center } from './models/center.model';
import { CenterRepository } from './repositories/center.repository';

@Injectable()
export class CenterService {
  constructor(private readonly centerRepository: CenterRepository) {}

  getCenterInfo(): Center {
    return this.centerRepository.findPrimary();
  }

  updateCenterInfo(dto: UpdateCenterDto): Center {
    const updateFields: Partial<
      Pick<Center, 'name' | 'address' | 'phone' | 'email'>
    > = {};
    if (dto.name !== undefined) updateFields.name = dto.name.trim();
    if (dto.address !== undefined) updateFields.address = dto.address.trim();
    if (dto.phone !== undefined) updateFields.phone = dto.phone.trim();
    if (dto.email !== undefined) updateFields.email = dto.email.trim();

    if (Object.keys(updateFields).length === 0) {
      return this.getCenterInfo();
    }

    return this.centerRepository.updatePrimary(updateFields);
  }
}
