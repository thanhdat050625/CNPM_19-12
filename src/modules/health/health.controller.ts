import { Controller, Get } from '@nestjs/common';
import { MockDatabaseService } from '../../database/mock-database.service';

@Controller('health')
export class HealthController {
  constructor(private readonly mockDb: MockDatabaseService) {}

  @Get()
  check() {
    return {
      status: 'UP',
      message: 'DatTech Academy server đang hoạt động bình thường',
      storage: 'in-memory-mock',
      totalCourses: this.mockDb.getCourseCount(),
      uptimeSeconds: Math.floor(process.uptime()),
    };
  }
}
