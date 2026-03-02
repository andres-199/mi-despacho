import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { Case, Document } from '../models/case.models'
import { environment } from '../../../environments/environment'

@Injectable({
	providedIn: 'root'
})
export class CaseService {
	private apiUrl = `${environment.apiUrl}/cases`;

	constructor(private http: HttpClient) { }

	getCaseDetails(id: string): Observable<{ case: Case; documents: Document[] }> {
		return this.http.get<{ case: Case; documents: Document[] }>(`${this.apiUrl}/${id}`)
	}

	uploadDocuments(caseId: string, title: string, description: string, files: File[]): Observable<Document[]> {
		const formData = new FormData()
		formData.append('title', title)
		formData.append('description', description)
		files.forEach(file => formData.append('files', file))

		return this.http.post<Document[]>(`${this.apiUrl}/${caseId}/documents`, formData)
	}
}
