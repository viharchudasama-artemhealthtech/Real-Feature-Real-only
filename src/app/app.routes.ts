import { Routes } from '@angular/router';
import { MedicalRecordsViewerComponent } from './features/medical-records/medical-records-viewer.component';

export const routes: Routes = [
    {
        path: 'medical-records/:patientId',
        component: MedicalRecordsViewerComponent
    },
    {
        path: '',
        redirectTo: '/medical-records/P001',
        pathMatch: 'full'
    }
];
