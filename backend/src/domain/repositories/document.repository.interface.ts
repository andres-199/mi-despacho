import { Document } from '../entities/document.entity';

export abstract class DocumentRepository {
  abstract findByCaseId(caseId: string): Promise<Document[]>;
  abstract save(document: Document): Promise<Document>;
  abstract saveMany(documents: Document[]): Promise<Document[]>;
}
