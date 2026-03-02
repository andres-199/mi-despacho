import { CaseRepository } from '../../domain/repositories/case.repository.interface';
import { DocumentRepository } from '../../domain/repositories/document.repository.interface';
import { Case } from '../../domain/entities/case.entity';
import { Document } from '../../domain/entities/document.entity';

import { Injectable } from '@nestjs/common';

@Injectable()
export class GetCaseDetailsUseCase {
  constructor(
    private readonly caseRepository: CaseRepository,
    private readonly documentRepository: DocumentRepository,
  ) {}

  async execute(
    caseId: string,
  ): Promise<{ case: Case; documents: Document[] }> {
    const legalCase = await this.caseRepository.findById(caseId);
    if (!legalCase) {
      throw new Error('Case not found');
    }

    const documents = await this.documentRepository.findByCaseId(caseId);
    return { case: legalCase, documents };
  }
}
