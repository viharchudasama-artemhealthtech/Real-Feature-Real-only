/**
 * Prescription Model
 * Represents medical prescriptions with medication details, dosage, and duration
 */

export interface Prescription {
    id: string;
    patientId: string;
    prescriptionDate: Date;
    doctorName: string;
    doctorId: string;
    medications: Medication[];
    diagnosis: string;
    instructions?: string;
    status: 'Active' | 'Completed' | 'Discontinued';
    validUntil?: Date;
}

export interface Medication {
    id: string;
    name: string;
    genericName?: string;
    dosage: string;
    frequency: string; // e.g., "Twice daily", "Every 8 hours"
    duration: string; // e.g., "7 days", "2 weeks"
    route: 'Oral' | 'Topical' | 'Injection' | 'Inhalation' | 'Other';
    instructions?: string; // e.g., "Take with food", "Before bedtime"
    startDate: Date;
    endDate?: Date;
}
