import { Module } from '@nestjs/common';
import { CenterController } from './center.controller';
import { CenterService } from './center.service';
import { CenterRepository } from './repositories/center.repository';

@Module({
  controllers: [CenterController],
  providers: [CenterRepository, CenterService],
})
export class CenterModule {}
