import { Inject, Injectable, Logger, OnModuleInit } from '@nestjs/common';
import type { ConfigType } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import databaseConfig from '../config/database.config';
import { Center, CenterDocument } from '../modules/center/schemas/center.schema';
import { Course, CourseDocument } from '../modules/courses/schemas/course.schema';

export const DAT_SEED_CENTER = {
  name: 'Trung tâm Đào tạo Lập trình DatTech Academy',
  address: '284 Lý Thường Kiệt, Phường 14, Quận 10, TP. Hồ Chí Minh',
  phone: '028 7300 4567',
  email: 'contact@dattech.edu.vn',
};

export const DAT_SEED_COURSES = [
  {
    id: 1,
    courseName: 'ReactJS Thực Chiến với TypeScript',
    duration: 42,
    tuition: 4600000,
    description:
      'Làm chủ React 19, TypeScript, TanStack Query và kiến trúc frontend hướng module.',
    status: true,
  },
  {
    id: 2,
    courseName: 'Backend NestJS & MongoDB từ Zero đến Hero',
    duration: 50,
    tuition: 5400000,
    description:
      'Xây dựng REST API chuẩn production với Repository Pattern, Interceptor, Pipe và Mongoose.',
    status: true,
  },
  {
    id: 3,
    courseName: 'Fullstack Web với Next.js và React',
    duration: 60,
    tuition: 6200000,
    description:
      'Phát triển ứng dụng SSR/SSG, tối ưu SEO và triển khai fullstack từ giao diện đến API.',
    status: true,
  },
  {
    id: 4,
    courseName: 'Java Spring Boot cho Microservices',
    duration: 56,
    tuition: 5800000,
    description:
      'Thiết kế dịch vụ phân tán với Spring Boot, Spring Data, Docker và Message Queue.',
    status: true,
  },
  {
    id: 5,
    courseName: 'SQL Server & PostgreSQL Tối Ưu Truy Vấn',
    duration: 32,
    tuition: 3400000,
    description:
      'Chuẩn hóa cơ sở dữ liệu quan hệ, đánh chỉ mục, phân tích Execution Plan và transaction.',
    status: true,
  },
  {
    id: 6,
    courseName: 'Thiết Kế UI/UX Hiện Đại với Figma',
    duration: 28,
    tuition: 3100000,
    description:
      'Xây dựng Design System, Wireframe, Prototype tương tác và quy trình bàn giao cho developer.',
    status: false,
  },
  {
    id: 7,
    courseName: 'Tự Động Hóa Kiểm Thử API với Postman & Newman',
    duration: 24,
    tuition: 2600000,
    description:
      'Viết test script tự động, quản lý môi trường và chạy kiểm thử hồi quy trong CI/CD.',
    status: false,
  },
];

@Injectable()
export class DatabaseSeederService implements OnModuleInit {
  private readonly logger = new Logger(DatabaseSeederService.name);

  constructor(
    @InjectModel(Center.name)
    private readonly centerModel: Model<CenterDocument>,
    @InjectModel(Course.name)
    private readonly courseModel: Model<CourseDocument>,
    @Inject(databaseConfig.KEY)
    private readonly dbConfig: ConfigType<typeof databaseConfig>,
  ) {}

  async onModuleInit(): Promise<void> {
    const centerCount = await this.centerModel.countDocuments().exec();
    if (centerCount === 0) {
      await this.centerModel.create(DAT_SEED_CENTER);
      this.logger.log(
        `Seeded default center info into ${this.dbConfig.dbName}.centers`,
      );
    }

    const courseCount = await this.courseModel.countDocuments().exec();
    if (courseCount === 0) {
      await this.courseModel.insertMany(DAT_SEED_COURSES);
      this.logger.log(
        `Seeded ${DAT_SEED_COURSES.length} courses into ${this.dbConfig.dbName}.courses`,
      );
    }
  }
}
