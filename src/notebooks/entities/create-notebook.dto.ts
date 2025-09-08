import { ApiProperty } from '@nestjs/swagger';
export class CreateNotebookDto {
  @ApiProperty({ description: 'Título del notebook' })
  title: string;
  @ApiProperty({ description: 'Contenido del notebook' })
  content: string;
}