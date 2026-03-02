import { Repository } from 'typeorm';
import { DocumentRepository } from '../../../domain/repositories/document.repository.interface';
import { Document } from '../../../domain/entities/document.entity';

export class TypeOrmDocumentRepository implements DocumentRepository {
  constructor(private readonly repository: Repository<Document>) {}

  async findByCaseId(caseId: string): Promise<Document[]> {
    return this.repository.findBy({ caseId } as any);
  }

  async save(document: Document): Promise<Document> {
    return this.repository.save(document);
  }

  async saveMany(documents: Document[]): Promise<Document[]> {
    return this.repository.save(documents);
  }
}
