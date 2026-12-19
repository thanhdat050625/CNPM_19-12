import { Injectable } from '@nestjs/common';
import { MockDatabaseService } from '../../../database/mock-database.service';
import type { Center } from '../models/center.model';

@Injectable()
export class CenterRepository {
  constructor(private readonly mockDb: MockDatabaseService) {}

  findPrimary(): Center {
    return this.mockDb.getCenter();
  }

  updatePrimary(
    updateFields: Partial<Pick<Center, 'name' | 'address' | 'phone' | 'email'>>,
  ): Center {
    return this.mockDb.updateCenter(updateFields);
  }
}
