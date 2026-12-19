import { Body, Controller, Get, Put } from '@nestjs/common';
import { CenterService } from './center.service';
import { UpdateCenterDto } from './dto/update-center.dto';

@Controller('center')
export class CenterController {
  constructor(private readonly centerService: CenterService) {}

  @Get()
  getCenter() {
    return this.centerService.getCenterInfo();
  }

  @Put()
  updateCenter(@Body() dto: UpdateCenterDto) {
    return this.centerService.updateCenterInfo(dto);
  }
}
