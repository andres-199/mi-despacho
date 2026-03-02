export interface Case {
	id: string
	clientName: string
	status: string
	startDate: string
	description: string
	folderNumber: string
}

export interface Document {
	id: string
	caseId: string
	title: string
	description: string
	fileName: string
	mimeType: string
	size: number
	uploadDate: string
	fileUrl: string
}
