import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { TypeOrmModule, getRepositoryToken } from '@nestjs/typeorm'
import { CaseController } from './infrastructure/controllers/case.controller'
import { CaseSchema } from './infrastructure/persistence/typeorm/case.schema'
import { DocumentSchema } from './infrastructure/persistence/typeorm/document.schema'
import { CaseRepository } from './domain/repositories/case.repository.interface'
import { DocumentRepository } from './domain/repositories/document.repository.interface'
import { TypeOrmCaseRepository } from './infrastructure/persistence/typeorm/typeorm-case.repository'
import { TypeOrmDocumentRepository } from './infrastructure/persistence/typeorm/typeorm-document.repository'
import { GetCaseDetailsUseCase } from './application/use-cases/get-case-details.use-case'
import { UploadDocumentsUseCase } from './application/use-cases/upload-documents.use-case'
import { Repository } from 'typeorm'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || '0000',
      database: process.env.DB_NAME || 'mi_despacho_db',
      entities: [CaseSchema, DocumentSchema],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([CaseSchema, DocumentSchema]),
  ],
  controllers: [CaseController],
  providers: [
    {
      provide: CaseRepository,
      useFactory: (repo: Repository<any>) => new TypeOrmCaseRepository(repo),
      inject: [getRepositoryToken(CaseSchema)],
    },
    {
      provide: DocumentRepository,
      useFactory: (repo: Repository<any>) =>
        new TypeOrmDocumentRepository(repo),
      inject: [getRepositoryToken(DocumentSchema)],
    },
    GetCaseDetailsUseCase,
    UploadDocumentsUseCase,
  ],
})
export class AppModule { }
