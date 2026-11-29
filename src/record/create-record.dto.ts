import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRecordDto {
  @ApiProperty({ example: 'ABC123', description: 'The first identifier' })
  @IsString()
  @IsNotEmpty({ message: 'id1 is required' })
  id1: string;

  @ApiProperty({ example: 'XYZ456', description: 'The second identifier' })
  @IsString()
  @IsNotEmpty({ message: 'id2 is required' })
  id2: string;
}