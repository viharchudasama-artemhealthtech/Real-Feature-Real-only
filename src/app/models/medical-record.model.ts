/**
 * Medical Record Models
 * Represents complete medical records including history, vital signs, and related medical data
 */

import { Prescription } from './prescription.model';
import { LabReport } from './lab-report.model';

export interface MedicalRecord {
    id: string;
    patientId: string;
    medicalHistory: MedicalHistoryEntry[];
    prescriptions: Prescription[];
    labReports: LabReport[];
    vitalSigns: VitalSigns[];
    allergies: string[];
    chronicConditions: string[];
    lastUpdated: Date;
}

export interface MedicalHistoryEntry {
    id: string;
    date: Date;
    diagnosis: string;
    symptoms: string[];
    treatment: string;
    doctorName: string;
    doctorSpecialization: string;
    notes?: string;
    followUpDate?: Date;
    visitType: 'OPD' | 'Emergency' | 'Follow-up' | 'Consultation';
}

export interface VitalSigns {
    id: string;
    recordedDate: Date;
    bloodPressureSystolic: number;
    bloodPressureDiastolic: number;
    heartRate: number; // beats per minute
    temperature: number; // in Celsius
    respiratoryRate: number; // breaths per minute
    oxygenSaturation: number; // percentage
    weight: number; // in kg
    height: number; // in cm
    bmi?: number;
    recordedBy: string;
}
