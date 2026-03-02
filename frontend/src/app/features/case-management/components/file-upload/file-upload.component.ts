import { Component, Output, EventEmitter, signal } from '@angular/core'

import { FormsModule } from '@angular/forms'
import { CaseService } from '../../../../core/services/case.service'

@Component({
    selector: 'app-file-upload',
    imports: [FormsModule],
    templateUrl: './file-upload.component.html'
})
export class FileUploadComponent {
  @Output() filesUploaded = new EventEmitter<void>();

  title = signal('');
  description = signal('');
  selectedFiles = signal<File[]>([]);
  isUploading = signal(false);
  caseId = '550e8400-e29b-41d4-a716-446655440000';

  constructor(private caseService: CaseService) { }

  onFileSelected(event: any) {
    this.selectedFiles.set(Array.from(event.target.files))
  }

  uploadFiles() {
    this.isUploading.set(true)
    this.caseService.uploadDocuments(this.caseId, this.title(), this.description(), this.selectedFiles()).subscribe({
      next: () => {
        this.isUploading.set(false)
        this.title.set('')
        this.description.set('')
        this.selectedFiles.set([])
        this.filesUploaded.emit()
      },
      error: () => {
        this.isUploading.set(false)
        alert('Error al subir archivos')
      }
    })
  }
}
