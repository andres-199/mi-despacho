import { EntitySchema } from 'typeorm';
import { Case } from '../../../domain/entities/case.entity';

export const CaseSchema = new EntitySchema<Case>({
  name: 'Case',
  target: Case,
  columns: {
    id: {
      type: 'uuid',
      primary: true,
      generated: 'uuid',
    },
    clientName: {
      type: 'varchar',
    },
    status: {
      type: 'varchar',
    },
    startDate: {
      type: 'timestamp',
    },
    description: {
      type: 'text',
    },
    folderNumber: {
      type: 'varchar',
    },
  },
});
