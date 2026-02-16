/**
 * Vital Signs Chart Component
 * Displays patient vital signs with visual indicators
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VitalSigns } from '../../../../models/medical-record.model';
import { DateFormatPipe } from '../../../../shared/pipes/date-format.pipe';

@Component({
    selector: 'app-vital-signs-chart',
    standalone: true,
    imports: [CommonModule, DateFormatPipe],
    templateUrl: './vital-signs-chart.component.html',
    styleUrl: './vital-signs-chart.component.css'
})
export class VitalSignsChartComponent {
    @Input() vitalSigns: VitalSigns[] = [];

    get latestVitals(): VitalSigns | null {
        if (this.vitalSigns.length === 0) return null;
        return this.vitalSigns[0];
    }

    getBPStatus(systolic: number, diastolic: number): string {
        if (systolic < 120 && diastolic < 80) return 'normal';
        if (systolic < 130 && diastolic < 80) return 'elevated';
        if (systolic < 140 || diastolic < 90) return 'high-stage1';
        return 'high-stage2';
    }

    getHeartRateStatus(rate: number): string {
        if (rate >= 60 && rate <= 100) return 'normal';
        if (rate < 60) return 'low';
        return 'high';
    }

    getTempStatus(temp: number): string {
        if (temp >= 36.1 && temp <= 37.2) return 'normal';
        if (temp < 36.1) return 'low';
        return 'high';
    }

    getOxygenStatus(oxygen: number): string {
        if (oxygen >= 95) return 'normal';
        if (oxygen >= 90) return 'low';
        return 'critical';
    }
}
