import { DataSource } from 'typeorm'
import { CaseSchema } from './src/infrastructure/persistence/typeorm/case.schema'
import { DocumentSchema } from './src/infrastructure/persistence/typeorm/document.schema'
import { CaseStatus } from './src/domain/entities/case.entity'
import { Client } from 'pg'
import * as dotenv from 'dotenv'

dotenv.config()

async function createDatabaseIfNotExists() {
	const client = new Client({
		user: process.env.DB_USER || 'postgres',
		host: process.env.DB_HOST || 'localhost',
		password: process.env.DB_PASSWORD || '0000',
		port: parseInt(process.env.DB_PORT || '5432'),
		database: 'postgres',
	})

	try {
		await client.connect()
		const res = await client.query("SELECT 1 FROM pg_database WHERE datname = 'mi_despacho_db'")
		if (res.rowCount === 0) {
			await client.query('CREATE DATABASE mi_despacho_db')
			console.log("Database 'mi_despacho_db' created successfully.")
		} else {
			console.log("Database 'mi_despacho_db' already exists.")
		}
	} catch (err) {
		console.error('Error creating database:', err)
	} finally {
		await client.end()
	}
}

async function seed() {
	await createDatabaseIfNotExists()

	const dataSource = new DataSource({
		type: 'postgres',
		host: process.env.DB_HOST || 'localhost',
		port: parseInt(process.env.DB_PORT || '5432'),
		username: process.env.DB_USER || 'postgres',
		password: process.env.DB_PASSWORD || '0000',
		database: process.env.DB_NAME || 'mi_despacho_db',
		entities: [CaseSchema, DocumentSchema],
		synchronize: true,
	})

	await dataSource.initialize()

	const caseRepo = dataSource.getRepository(CaseSchema)

	const existingCase = await caseRepo.findOneBy({ id: '550e8400-e29b-41d4-a716-446655440000' } as any)
	if (!existingCase) {
		await caseRepo.save({
			id: '550e8400-e29b-41d4-a716-446655440000',
			clientName: 'Santiago Giraldo',
			status: CaseStatus.ACTIVE,
			startDate: new Date(),
			description: 'Proceso de restitución de inmueble arrendado y cobro de cánones adeudados. Etapa de probatoria en curso.',
			folderNumber: '2024-00152',
		})
		console.log('Seed: Test case created')
	} else {
		console.log('Seed: Test case already exists')
	}

	await dataSource.destroy()
}

seed().catch(console.error)
