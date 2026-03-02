import { Component, OnInit, signal } from '@angular/core'
import { CommonModule } from '@angular/common'
import { CaseService } from '../../core/services/case.service'
import { Case, Document } from '../../core/models/case.models'
import { DocumentListComponent } from './components/document-list/document-list.component'
import { FileUploadComponent } from './components/file-upload/file-upload.component'

@Component({
    selector: 'app-case-dashboard',
    imports: [CommonModule, DocumentListComponent, FileUploadComponent],
    templateUrl: './case-dashboard.component.html',
    styleUrl: './case-dashboard.component.css'
})
export class CaseDashboardComponent implements OnInit {
  caseData = signal<Case | undefined>(undefined);
  documents = signal<Document[]>([]);
  caseId = '550e8400-e29b-41d4-a716-446655440000';

  constructor(private caseService: CaseService) { }

  ngOnInit() {
    this.loadCaseDetails()
  }

  loadCaseDetails() {
    this.caseService.getCaseDetails(this.caseId).subscribe(data => {
      this.caseData.set(data.case)
      this.documents.set(data.documents)
    })
  }

  onFilesUploaded() {
    this.loadCaseDetails()
  }
}
