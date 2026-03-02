import { Repository } from 'typeorm';
import { CaseRepository } from '../../../domain/repositories/case.repository.interface';
import { Case } from '../../../domain/entities/case.entity';

export class TypeOrmCaseRepository implements CaseRepository {
  constructor(private readonly repository: Repository<Case>) {}

  async findById(id: string): Promise<Case | null> {
    return this.repository.findOneBy({ id } as any);
  }

  async findAll(): Promise<Case[]> {
    return this.repository.find();
  }

  async save(legalCase: Case): Promise<Case> {
    return this.repository.save(legalCase);
  }
}
