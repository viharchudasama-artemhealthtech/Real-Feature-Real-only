/**
 * Medical Records Service
 * Provides medical records, history, prescriptions, and lab reports
 * Currently uses mock data - can be replaced with HTTP calls to backend API
 */

import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { MedicalRecord, MedicalHistoryEntry, VitalSigns } from '../models/medical-record.model';
import { Prescription } from '../models/prescription.model';
import { LabReport } from '../models/lab-report.model';

@Injectable({
    providedIn: 'root'
})
export class MedicalRecordsService {

    // Mock medical records data
    private mockMedicalRecords: Map<string, MedicalRecord> = new Map([
        ['P001', {
            id: 'MR001',
            patientId: 'P001',
            medicalHistory: [
                {
                    id: 'MH001',
                    date: new Date('2026-02-10'),
                    diagnosis: 'Seasonal Allergic Rhinitis',
                    symptoms: ['Sneezing', 'Runny nose', 'Itchy eyes'],
                    treatment: 'Antihistamines prescribed, advised to avoid allergens',
                    doctorName: 'Dr. Anjali Mehta',
                    doctorSpecialization: 'General Physician',
                    notes: 'Patient responded well to treatment',
                    followUpDate: new Date('2026-02-24'),
                    visitType: 'OPD'
                },
                {
                    id: 'MH002',
                    date: new Date('2026-01-15'),
                    diagnosis: 'Hypertension - Stage 1',
                    symptoms: ['Headache', 'Dizziness'],
                    treatment: 'Lifestyle modifications, BP monitoring, medication started',
                    doctorName: 'Dr. Suresh Reddy',
                    doctorSpecialization: 'Cardiologist',
                    notes: 'Regular monitoring required',
                    followUpDate: new Date('2026-03-15'),
                    visitType: 'Consultation'
                },
                {
                    id: 'MH003',
                    date: new Date('2025-11-20'),
                    diagnosis: 'Acute Gastritis',
                    symptoms: ['Abdominal pain', 'Nausea', 'Loss of appetite'],
                    treatment: 'Antacids, dietary modifications',
                    doctorName: 'Dr. Anjali Mehta',
                    doctorSpecialization: 'General Physician',
                    visitType: 'OPD'
                }
            ],
            prescriptions: [
                {
                    id: 'RX001',
                    patientId: 'P001',
                    prescriptionDate: new Date('2026-02-10'),
                    doctorName: 'Dr. Anjali Mehta',
                    doctorId: 'DOC001',
                    medications: [
                        {
                            id: 'MED001',
                            name: 'Cetirizine',
                            genericName: 'Cetirizine Hydrochloride',
                            dosage: '10mg',
                            frequency: 'Once daily',
                            duration: '14 days',
                            route: 'Oral',
                            instructions: 'Take at bedtime',
                            startDate: new Date('2026-02-10'),
                            endDate: new Date('2026-02-24')
                        }
                    ],
                    diagnosis: 'Seasonal Allergic Rhinitis',
                    instructions: 'Avoid exposure to dust and pollen',
                    status: 'Active',
                    validUntil: new Date('2026-02-24')
                },
                {
                    id: 'RX002',
                    patientId: 'P001',
                    prescriptionDate: new Date('2026-01-15'),
                    doctorName: 'Dr. Suresh Reddy',
                    doctorId: 'DOC002',
                    medications: [
                        {
                            id: 'MED002',
                            name: 'Amlodipine',
                            genericName: 'Amlodipine Besylate',
                            dosage: '5mg',
                            frequency: 'Once daily',
                            duration: 'Ongoing',
                            route: 'Oral',
                            instructions: 'Take in the morning',
                            startDate: new Date('2026-01-15')
                        }
                    ],
                    diagnosis: 'Hypertension',
                    instructions: 'Monitor BP regularly, reduce salt intake',
                    status: 'Active'
                }
            ],
            labReports: [
                {
                    id: 'LAB001',
                    patientId: 'P001',
                    reportDate: new Date('2026-01-10'),
                    reportType: 'Complete Blood Count (CBC)',
                    orderedBy: 'Dr. Suresh Reddy',
                    tests: [
                        {
                            id: 'TEST001',
                            testName: 'Hemoglobin',
                            result: 14.5,
                            unit: 'g/dL',
                            normalRange: '13.5-17.5',
                            status: 'Normal'
                        },
                        {
                            id: 'TEST002',
                            testName: 'WBC Count',
                            result: 8500,
                            unit: 'cells/μL',
                            normalRange: '4000-11000',
                            status: 'Normal'
                        },
                        {
                            id: 'TEST003',
                            testName: 'Platelet Count',
                            result: 250000,
                            unit: 'cells/μL',
                            normalRange: '150000-450000',
                            status: 'Normal'
                        }
                    ],
                    status: 'Completed',
                    reviewedBy: 'Dr. Suresh Reddy',
                    reviewDate: new Date('2026-01-11')
                },
                {
                    id: 'LAB002',
                    patientId: 'P001',
                    reportDate: new Date('2026-01-10'),
                    reportType: 'Lipid Profile',
                    orderedBy: 'Dr. Suresh Reddy',
                    tests: [
                        {
                            id: 'TEST004',
                            testName: 'Total Cholesterol',
                            result: 210,
                            unit: 'mg/dL',
                            normalRange: '<200',
                            status: 'Abnormal',
                            remarks: 'Slightly elevated'
                        },
                        {
                            id: 'TEST005',
                            testName: 'LDL Cholesterol',
                            result: 135,
                            unit: 'mg/dL',
                            normalRange: '<100',
                            status: 'Abnormal',
                            remarks: 'Elevated - dietary modifications recommended'
                        },
                        {
                            id: 'TEST006',
                            testName: 'HDL Cholesterol',
                            result: 45,
                            unit: 'mg/dL',
                            normalRange: '>40',
                            status: 'Normal'
                        },
                        {
                            id: 'TEST007',
                            testName: 'Triglycerides',
                            result: 150,
                            unit: 'mg/dL',
                            normalRange: '<150',
                            status: 'Normal'
                        }
                    ],
                    status: 'Completed',
                    reviewedBy: 'Dr. Suresh Reddy',
                    reviewDate: new Date('2026-01-11'),
                    notes: 'Recommend dietary changes and exercise'
                }
            ],
            vitalSigns: [
                {
                    id: 'VS001',
                    recordedDate: new Date('2026-02-10'),
                    bloodPressureSystolic: 128,
                    bloodPressureDiastolic: 82,
                    heartRate: 75,
                    temperature: 36.8,
                    respiratoryRate: 16,
                    oxygenSaturation: 98,
                    weight: 75,
                    height: 172,
                    bmi: 25.3,
                    recordedBy: 'Nurse Kavita'
                },
                {
                    id: 'VS002',
                    recordedDate: new Date('2026-01-15'),
                    bloodPressureSystolic: 138,
                    bloodPressureDiastolic: 88,
                    heartRate: 78,
                    temperature: 37.0,
                    respiratoryRate: 18,
                    oxygenSaturation: 97,
                    weight: 76,
                    height: 172,
                    bmi: 25.7,
                    recordedBy: 'Nurse Priya'
                }
            ],
            allergies: ['Penicillin', 'Pollen'],
            chronicConditions: ['Hypertension'],
            lastUpdated: new Date('2026-02-10')
        }]
    ]);

    constructor() { }

    /**
     * Get complete medical record for a patient
     * @param patientId - Patient ID
     * @returns Observable of MedicalRecord or null
     */
    getMedicalRecord(patientId: string): Observable<MedicalRecord | null> {
        const record = this.mockMedicalRecords.get(patientId);
        return of(record || null).pipe(delay(800));
    }

    /**
     * Get medical history for a patient
     * @param patientId - Patient ID
     * @returns Observable of MedicalHistoryEntry array
     */
    getMedicalHistory(patientId: string): Observable<MedicalHistoryEntry[]> {
        const record = this.mockMedicalRecords.get(patientId);
        return of(record?.medicalHistory || []).pipe(delay(600));
    }

    /**
     * Get prescriptions for a patient
     * @param patientId - Patient ID
     * @returns Observable of Prescription array
     */
    getPrescriptions(patientId: string): Observable<Prescription[]> {
        const record = this.mockMedicalRecords.get(patientId);
        return of(record?.prescriptions || []).pipe(delay(600));
    }

    /**
     * Get lab reports for a patient
     * @param patientId - Patient ID
     * @returns Observable of LabReport array
     */
    getLabReports(patientId: string): Observable<LabReport[]> {
        const record = this.mockMedicalRecords.get(patientId);
        return of(record?.labReports || []).pipe(delay(600));
    }

    /**
     * Get vital signs for a patient
     * @param patientId - Patient ID
     * @returns Observable of VitalSigns array
     */
    getVitalSigns(patientId: string): Observable<VitalSigns[]> {
        const record = this.mockMedicalRecords.get(patientId);
        return of(record?.vitalSigns || []).pipe(delay(600));
    }
}
