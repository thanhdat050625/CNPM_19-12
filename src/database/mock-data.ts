import type { Center } from '../modules/center/models/center.model';
import type { Course } from '../modules/courses/models/course.model';

const NOW = new Date().toISOString();

export const INITIAL_CENTER: Center = {
  name: 'Trung tâm Đào tạo Lập trình DatTech Academy',
  address: '284 Lý Thường Kiệt, Phường 14, Quận 10, TP. Hồ Chí Minh',
  phone: '028 7300 4567',
  email: 'contact@dattech.edu.vn',
  createdAt: NOW,
  updatedAt: NOW,
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 1,
    courseName: 'ReactJS Thực Chiến với TypeScript',
    duration: 42,
    tuition: 4600000,
    description:
      'Làm chủ React 19, TypeScript, TanStack Query và kiến trúc frontend hướng module.',
    status: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 2,
    courseName: 'Backend NestJS & REST API từ Zero đến Hero',
    duration: 50,
    tuition: 5400000,
    description:
      'Xây dựng REST API chuẩn production với Repository Pattern, Interceptor, Pipe và kiến trúc module.',
    status: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 3,
    courseName: 'Fullstack Web với Next.js và React',
    duration: 60,
    tuition: 6200000,
    description:
      'Phát triển ứng dụng SSR/SSG, tối ưu SEO và triển khai fullstack từ giao diện đến API.',
    status: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 4,
    courseName: 'Java Spring Boot cho Microservices',
    duration: 56,
    tuition: 5800000,
    description:
      'Thiết kế dịch vụ phân tán với Spring Boot, Spring Data, Docker và Message Queue.',
    status: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 5,
    courseName: 'SQL Server & PostgreSQL Tối Ưu Truy Vấn',
    duration: 32,
    tuition: 3400000,
    description:
      'Chuẩn hóa cơ sở dữ liệu quan hệ, đánh chỉ mục, phân tích Execution Plan và transaction.',
    status: true,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 6,
    courseName: 'Thiết Kế UI/UX Hiện Đại với Figma',
    duration: 28,
    tuition: 3100000,
    description:
      'Xây dựng Design System, Wireframe, Prototype tương tác và quy trình bàn giao cho developer.',
    status: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 7,
    courseName: 'Tự Động Hóa Kiểm Thử API với Postman & Newman',
    duration: 24,
    tuition: 2600000,
    description:
      'Viết test script tự động, quản lý môi trường và chạy kiểm thử hồi quy trong CI/CD.',
    status: false,
    createdAt: NOW,
    updatedAt: NOW,
  },
];
