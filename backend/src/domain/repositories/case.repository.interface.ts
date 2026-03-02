import { Case } from '../entities/case.entity';

export abstract class CaseRepository {
  abstract findById(id: string): Promise<Case | null>;
  abstract findAll(): Promise<Case[]>;
  abstract save(legalCase: Case): Promise<Case>;
}
