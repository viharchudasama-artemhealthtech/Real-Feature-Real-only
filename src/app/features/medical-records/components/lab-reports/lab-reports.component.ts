/**
 * Lab Reports Component
 * Displays laboratory test reports with results and status indicators
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabReport } from '../../../../models/lab-report.model';
import { DateFormatPipe } from '../../../../shared/pipes/date-format.pipe';
import { StatusBadgePipe } from '../../../../shared/pipes/status-badge.pipe';

@Component({
    selector: 'app-lab-reports',
    standalone: true,
    imports: [CommonModule, DateFormatPipe, StatusBadgePipe],
    templateUrl: './lab-reports.component.html',
    styleUrl: './lab-reports.component.css'
})
export class LabReportsComponent {
    @Input() labReports: LabReport[] = [];
}
