import { DocumentRepository } from '../../domain/repositories/document.repository.interface';
import { Document } from '../../domain/entities/document.entity';
import { v4 as uuidv4 } from 'uuid';

export interface UploadDocumentsDto {
  caseId: string;
  title: string;
  description: string;
  files: {
    originalname: string;
    mimetype: string;
    size: number;
    path: string;
  }[];
}

import { Injectable } from '@nestjs/common';

@Injectable()
export class UploadDocumentsUseCase {
  constructor(private readonly documentRepository: DocumentRepository) {}

  async execute(dto: UploadDocumentsDto): Promise<Document[]> {
    const documents = dto.files.map(
      (file) =>
        new Document(
          uuidv4(),
          dto.caseId,
          dto.title,
          dto.description,
          file.originalname,
          file.mimetype,
          file.size,
          new Date(),
          file.path,
        ),
    );

    return this.documentRepository.saveMany(documents);
  }
}
