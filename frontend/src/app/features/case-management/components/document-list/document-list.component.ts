import { Component, input } from '@angular/core'
import { CommonModule } from '@angular/common'
import { Document } from '../../../../core/models/case.models'

@Component({
    selector: 'app-document-list',
    imports: [CommonModule],
    templateUrl: './document-list.component.html'
})
export class DocumentListComponent {
  documents = input<Document[]>([]);
}
