import { Module } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import databaseConfig from '../config/database.config';
import { Center, CenterSchema } from '../modules/center/schemas/center.schema';
import { Course, CourseSchema } from '../modules/courses/schemas/course.schema';
import { DatabaseSeederService } from './seeder.service';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [databaseConfig.KEY],
      useFactory: (config: ConfigType<typeof databaseConfig>) => ({
        uri: config.uri,
        dbName: config.dbName,
      }),
    }),
    MongooseModule.forFeature([
      { name: Center.name, schema: CenterSchema },
      { name: Course.name, schema: CourseSchema },
    ]),
  ],
  providers: [DatabaseSeederService],
})
export class DatabaseModule {}
