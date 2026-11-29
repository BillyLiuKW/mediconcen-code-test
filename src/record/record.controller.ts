import { Controller, Post, Body, ValidationPipe } from '@nestjs/common';
import { RecordService } from './record.service';
import { CreateRecordDto } from './create-record.dto';

@Controller('records')
export class RecordController {
  constructor(private readonly recordService: RecordService) {}

  @Post()
  async createRecord(@Body(new ValidationPipe()) dto: CreateRecordDto) {
    return this.recordService.processIds(dto.id1, dto.id2);
  }
}