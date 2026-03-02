import { EntitySchema } from 'typeorm';
import { Document } from '../../../domain/entities/document.entity';

export const DocumentSchema = new EntitySchema<Document>({
  name: 'Document',
  target: Document,
  columns: {
    id: {
      type: 'uuid',
      primary: true,
      generated: 'uuid',
    },
    caseId: {
      type: 'uuid',
    },
    title: {
      type: 'varchar',
    },
    description: {
      type: 'text',
    },
    fileName: {
      type: 'varchar',
    },
    mimeType: {
      type: 'varchar',
    },
    size: {
      type: 'int',
    },
    uploadDate: {
      type: 'timestamp',
    },
    fileUrl: {
      type: 'varchar',
    },
  },
});
