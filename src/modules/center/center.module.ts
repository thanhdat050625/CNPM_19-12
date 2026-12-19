import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CenterController } from './center.controller';
import { CenterService } from './center.service';
import { CenterRepository } from './repositories/center.repository';
import { Center, CenterSchema } from './schemas/center.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Center.name, schema: CenterSchema }]),
  ],
  controllers: [CenterController],
  providers: [CenterRepository, CenterService],
})
export class CenterModule {}
