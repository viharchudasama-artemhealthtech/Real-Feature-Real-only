/**
 * Patient Info Card Component
 * Displays patient demographic information in a card layout
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Patient } from '../../../../models/patient.model';

@Component({
    selector: 'app-patient-info-card',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './patient-info-card.component.html',
    styleUrl: './patient-info-card.component.css'
})
export class PatientInfoCardComponent {
    @Input() patient: Patient | null = null;
}
