# DatTech Academy API (`Dat/backend`)

Backend REST API xây dựng bằng **NestJS + MongoDB Local (Mongoose)** đáp ứng đầy đủ yêu cầu của bài tập `BTTRIENKHAIWEB.pdf`.

## 1. Cấu hình MongoDB Local (độc lập, không dùng Mongo Cloud)

File `.env`:
```env
PORT=4000
MONGO_URI=mongodb://127.0.0.1:27017/CNPM_19-12_Dat
MONGO_DB_NAME=CNPM_19-12_Dat
```

- **Database**: `CNPM_19-12_Dat`
- **Collections**: `centers`, `courses` (cấu hình `versionKey: false` để không sinh trường `__v`).
- Khi khởi động lần đầu với DB trống, `DatabaseSeederService` tự động seed:
  - 1 trung tâm: `Trung tâm Đào tạo Lập trình DatTech Academy`
  - 7 khóa học mẫu (`id: 1..7`, 5 khóa đang mở `status: true`, 2 khóa đã đóng `status: false`, gồm 2 khóa chứa từ khóa `React`).

## 2. Đặc điểm kiến trúc nổi bật

1. **Repository Pattern (tách tầng DAL)**: `CoursesRepository` và `CenterRepository` đảm nhận toàn bộ truy vấn Mongoose; `CoursesService` và `CenterService` chỉ chứa business logic (không dùng `@InjectModel`).
2. **Global Cross-Cutting Layer (`src/common/`) + Global Prefix**:
   - `app.setGlobalPrefix('api', { exclude: [{ path: 'health', method: RequestMethod.GET }] })`.
   - `TransformResponseInterceptor` chuẩn hóa mọi phản hồi thành công về dạng `{ success: true, statusCode, timestamp, data }`.
   - `HttpExceptionFilter` chuẩn hóa mọi lỗi về dạng `{ success: false, statusCode, path, timestamp, message }`.
3. **Typed Config Factory + `DatabaseModule` tập trung**:
   - `src/config/database.config.ts` dùng `registerAs('database', ...)`.
   - `src/database/database.module.ts` quản lý kết nối MongoDB và chạy `DatabaseSeederService` tập trung thay vì rải seed ở từng module.
4. **Custom Pipe `ParseCourseIdPipe` + cấu trúc `src/modules/`**:
   - `ParseCourseIdPipe` xác thực và chuyển đổi `:id` thành kiểu `CourseIdentifier` (`numeric` hoặc `objectId`) ngay trước khi vào controller/service.

## 3. Danh sách Endpoint

| Chức năng | Method | Endpoint | Mô tả |
| :--- | :--- | :--- | :--- |
| Kiểm tra Server | `GET` | `/health` | Trạng thái server, tên DB, host và trạng thái kết nối MongoDB |
| Thông tin trung tâm | `GET` | `/api/center` | Trả về `name`, `address`, `phone`, `email` |
| Cập nhật trung tâm | `PUT` | `/api/center` | Cập nhật thông tin trung tâm |
| Danh sách khóa học | `GET` | `/api/courses` | Lấy toàn bộ khóa học |
| Lọc khóa học đang mở | `GET` | `/api/courses?status=true` | Hỗ trợ `status`, `open`, `onlyOpen`, `isOpen` (`true/false/open/closed/1/0`) |
| Tìm kiếm theo tên | `GET` | `/api/courses/search?name=React` | Tìm theo `courseName`, không phân biệt hoa/thường |
| Chi tiết khóa học | `GET` | `/api/courses/:id` | Tra cứu theo `id` (số) hoặc Mongo `_id` |
| Thêm khóa học | `POST` | `/api/courses` | Tạo mới khóa học (tự tăng `id` nếu bỏ trống) |
| Cập nhật khóa học | `PUT` / `PATCH` | `/api/courses/:id` | Cập nhật khóa học |
| Xóa khóa học | `DELETE` | `/api/courses/:id` | Xóa khóa học |

## 4. Cài đặt & chạy local

```bash
cd Btap_19-12/Dat/backend
npm install
npm run build
npm run start:dev
```

Import file `Dat_CNPM_19-12.postman_collection.json` vào Postman để kiểm thử nhanh (`baseUrl = http://localhost:4000`).
