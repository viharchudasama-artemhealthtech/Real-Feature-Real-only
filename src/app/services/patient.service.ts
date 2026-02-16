/**
 * Patient Service
 * Provides patient data retrieval and management
 * Currently uses mock data - can be replaced with HTTP calls to backend API
 */

import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { Patient } from '../models/patient.model';

@Injectable({
    providedIn: 'root'
})
export class PatientService {

    // Mock patient data
    private mockPatients: Patient[] = [
        {
            id: 'P001',
            mrn: 'MRN-2026-001',
            firstName: 'Rajesh',
            lastName: 'Kumar',
            dateOfBirth: new Date('1985-03-15'),
            age: 41,
            gender: 'Male',
            bloodGroup: 'O+',
            contactNumber: '+91-9876543210',
            email: 'rajesh.kumar@email.com',
            address: {
                street: '123 MG Road',
                city: 'Mumbai',
                state: 'Maharashtra',
                zipCode: '400001',
                country: 'India'
            },
            emergencyContact: {
                name: 'Priya Kumar',
                relationship: 'Spouse',
                phoneNumber: '+91-9876543211'
            },
            registrationDate: new Date('2024-01-15'),
            lastVisitDate: new Date('2026-02-10')
        },
        {
            id: 'P002',
            mrn: 'MRN-2026-002',
            firstName: 'Priya',
            lastName: 'Sharma',
            dateOfBirth: new Date('1990-07-22'),
            age: 35,
            gender: 'Female',
            bloodGroup: 'A+',
            contactNumber: '+91-9876543220',
            email: 'priya.sharma@email.com',
            address: {
                street: '456 Park Street',
                city: 'Delhi',
                state: 'Delhi',
                zipCode: '110001',
                country: 'India'
            },
            emergencyContact: {
                name: 'Amit Sharma',
                relationship: 'Spouse',
                phoneNumber: '+91-9876543221'
            },
            registrationDate: new Date('2024-06-20'),
            lastVisitDate: new Date('2026-02-12')
        }
    ];

    constructor() { }

    /**
     * Get patient by ID
     * @param patientId - Patient ID
     * @returns Observable of Patient or null
     */
    getPatient(patientId: string): Observable<Patient | null> {
        const patient = this.mockPatients.find(p => p.id === patientId);
        // Simulate network delay
        return of(patient || null).pipe(delay(500));
    }

    /**
     * Search patients by name or MRN
     * @param query - Search query
     * @returns Observable of Patient array
     */
    searchPatients(query: string): Observable<Patient[]> {
        const lowerQuery = query.toLowerCase();
        const results = this.mockPatients.filter(p =>
            p.firstName.toLowerCase().includes(lowerQuery) ||
            p.lastName.toLowerCase().includes(lowerQuery) ||
            p.mrn.toLowerCase().includes(lowerQuery)
        );
        return of(results).pipe(delay(300));
    }

    /**
     * Get all patients
     * @returns Observable of Patient array
     */
    getAllPatients(): Observable<Patient[]> {
        return of(this.mockPatients).pipe(delay(500));
    }
}
