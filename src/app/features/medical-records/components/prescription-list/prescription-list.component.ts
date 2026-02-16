/**
 * Prescription List Component
 * Displays patient prescriptions with medication details
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Prescription } from '../../../../models/prescription.model';
import { DateFormatPipe } from '../../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../../shared/pipes/status-badge.pipe';

@Component({
    selector: 'app-prescription-list',
    standalone: true,
    imports: [CommonModule, DateFormatPipe, StatusBadgePipe],
    templateUrl: './prescription-list.component.html',
    styleUrl: './prescription-list.component.css'
})
export class PrescriptionListComponent {
    @Input() prescriptions: Prescription[] = [];
}
