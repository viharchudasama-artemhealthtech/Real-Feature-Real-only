/**
 * Lab Report Model
 * Represents laboratory test reports with test results and normal ranges
 */

export interface LabReport {
    id: string;
    patientId: string;
    reportDate: Date;
    reportType: string; // e.g., "Blood Test", "Urine Analysis", "X-Ray"
    orderedBy: string; // Doctor name
    tests: LabTest[];
    status: 'Pending' | 'Completed' | 'Reviewed';
    reviewedBy?: string;
    reviewDate?: Date;
    notes?: string;
}

export interface LabTest {
    id: string;
    testName: string;
    result: string | number;
    unit: string;
    normalRange: string;
    status: 'Normal' | 'Abnormal' | 'Critical';
    remarks?: string;
}
