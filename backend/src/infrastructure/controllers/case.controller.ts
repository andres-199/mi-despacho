import {
  Controller,
  Get,
  Post,
  Param,
  UseInterceptors,
  UploadedFiles,
  Body,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { GetCaseDetailsUseCase } from '../../application/use-cases/get-case-details.use-case';
import { UploadDocumentsUseCase } from '../../application/use-cases/upload-documents.use-case';
import { diskStorage } from 'multer';
import { extname } from 'path';

@Controller('cases')
export class CaseController {
  constructor(
    private readonly getCaseDetailsUseCase: GetCaseDetailsUseCase,
    private readonly uploadDocumentsUseCase: UploadDocumentsUseCase,
  ) {}

  @Get(':id')
  async getCaseDetails(@Param('id') id: string) {
    return this.getCaseDetailsUseCase.execute(id);
  }

  @Post(':id/documents')
  @UseInterceptors(
    FilesInterceptor('files', 10, {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const randomName = Array(32)
            .fill(null)
            .map(() => Math.round(Math.random() * 16).toString(16))
            .join('');
          return cb(null, `${randomName}${extname(file.originalname)}`);
        },
      }),
    }),
  )
  async uploadDocuments(
    @Param('id') caseId: string,
    @Body('title') title: string,
    @Body('description') description: string,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.uploadDocumentsUseCase.execute({
      caseId,
      title,
      description,
      files: files.map((f) => ({
        originalname: f.originalname,
        mimetype: f.mimetype,
        size: f.size,
        path: f.path,
      })),
    });
  }
}
