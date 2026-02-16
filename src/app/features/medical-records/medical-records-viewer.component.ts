/**
 * Medical Records Viewer Component
 * Main container component for displaying patient medical records
 * Orchestrates all child components and manages data fetching
 */

import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';

import { PatientService } from '../../services/patient.service';
import { MedicalRecordsService } from '../../services/medical-records.service';
import { Patient } from '../../models/patient.model';
import { MedicalHistoryEntry, VitalSigns } from '../../models/medical-record.model';
import { Prescription } from '../../models/prescription.model';
import { LabReport } from '../../models/lab-report.model';

import { PatientInfoCardComponent } from './components/patient-info-card/patient-info-card.component';
import { MedicalHistoryTimelineComponent } from './components/medical-history-timeline/medical-history-timeline.component';
import { PrescriptionListComponent } from './components/prescription-list/prescription-list.component';
import { LabReportsComponent } from './components/lab-reports/lab-reports.component';
import { VitalSignsChartComponent } from './components/vital-signs-chart/vital-signs-chart.component';

@Component({
    selector: 'app-medical-records-viewer',
    standalone: true,
    imports: [
        CommonModule,
        PatientInfoCardComponent,
        MedicalHistoryTimelineComponent,
        PrescriptionListComponent,
        LabReportsComponent,
        VitalSignsChartComponent
    ],
    templateUrl: './medical-records-viewer.component.html',
    styleUrl: './medical-records-viewer.component.css'
})
export class MedicalRecordsViewerComponent implements OnInit {
    // Signals for reactive state management
    patient = signal<Patient | null>(null);
    medicalHistory = signal<MedicalHistoryEntry[]>([]);
    prescriptions = signal<Prescription[]>([]);
    labReports = signal<LabReport[]>([]);
    vitalSigns = signal<VitalSigns[]>([]);

    loading = signal<boolean>(true);
    error = signal<string | null>(null);

    activeTab = signal<string>('history');

    constructor(
        private route: ActivatedRoute,
        private patientService: PatientService,
        private medicalRecordsService: MedicalRecordsService
    ) { }

    ngOnInit(): void {
        const patientId = this.route.snapshot.paramMap.get('patientId');

        if (!patientId) {
            this.error.set('No patient ID provided');
            this.loading.set(false);
            return;
        }

        this.loadPatientData(patientId);
    }

    private loadPatientData(patientId: string): void {
        this.loading.set(true);
        this.error.set(null);

        forkJoin({
            patient: this.patientService.getPatient(patientId),
            history: this.medicalRecordsService.getMedicalHistory(patientId),
            prescriptions: this.medicalRecordsService.getPrescriptions(patientId),
            labReports: this.medicalRecordsService.getLabReports(patientId),
            vitalSigns: this.medicalRecordsService.getVitalSigns(patientId)
        }).subscribe({
            next: (data) => {
                if (!data.patient) {
                    this.error.set('Patient not found');
                } else {
                    this.patient.set(data.patient);
                    this.medicalHistory.set(data.history);
                    this.prescriptions.set(data.prescriptions);
                    this.labReports.set(data.labReports);
                    this.vitalSigns.set(data.vitalSigns);
                }
                this.loading.set(false);
            },
            error: (err) => {
                console.error('Error loading patient data:', err);
                this.error.set('Failed to load patient data. Please try again.');
                this.loading.set(false);
            }
        });
    }

    setActiveTab(tab: string): void {
        this.activeTab.set(tab);
    }
}
