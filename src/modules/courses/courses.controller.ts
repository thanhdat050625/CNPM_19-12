import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  type CourseIdentifier,
  ParseCourseIdPipe,
} from '../../common/pipes/parse-course-id.pipe';
import { CoursesService } from './courses.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { QueryCourseDto } from './dto/query-course.dto';
import { UpdateCourseDto } from './dto/update-course.dto';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Get()
  findAll(@Query() query: QueryCourseDto) {
    return this.coursesService.findAll(query);
  }

  // Declared before @Get(':id') so "search" is never passed into ParseCourseIdPipe.
  @Get('search')
  search(@Query() query: QueryCourseDto) {
    return this.coursesService.search(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseCourseIdPipe) id: CourseIdentifier) {
    return this.coursesService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateCourseDto) {
    return this.coursesService.create(dto);
  }

  @Put(':id')
  update(
    @Param('id', ParseCourseIdPipe) id: CourseIdentifier,
    @Body() dto: UpdateCourseDto,
  ) {
    return this.coursesService.update(id, dto);
  }

  @Patch(':id')
  partialUpdate(
    @Param('id', ParseCourseIdPipe) id: CourseIdentifier,
    @Body() dto: UpdateCourseDto,
  ) {
    return this.coursesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseCourseIdPipe) id: CourseIdentifier) {
    return this.coursesService.remove(id);
  }
}
