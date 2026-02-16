/**
 * Medical History Timeline Component
 * Displays patient medical history in a chronological timeline
 */

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MedicalHistoryEntry } from '../../../../models/medical-record.model';
import { DateFormatPipe } from '../../../../shared/pipes/date-format.pipe';

@Component({
    selector: 'app-medical-history-timeline',
    standalone: true,
    imports: [CommonModule, DateFormatPipe],
    templateUrl: './medical-history-timeline.component.html',
    styleUrl: './medical-history-timeline.component.css'
})
export class MedicalHistoryTimelineComponent {
    @Input() history: MedicalHistoryEntry[] = [];
}
