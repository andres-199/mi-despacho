import { Routes } from '@angular/router'
import { CaseDashboardComponent } from './features/case-management/case-dashboard.component'

export const routes: Routes = [
	{ path: '', redirectTo: 'case/550e8400-e29b-41d4-a716-446655440000', pathMatch: 'full' },
	{ path: 'case/:id', component: CaseDashboardComponent }
]
