/**
 * Status Badge Pipe
 * Returns CSS class names for status badges based on status values
 * Used for prescriptions, lab reports, and other status indicators
 */

import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'statusBadge',
    standalone: true
})
export class StatusBadgePipe implements PipeTransform {

    transform(status: string | undefined | null): string {
        if (!status) return 'badge-default';

        const normalizedStatus = status.toLowerCase();

        // Prescription status
        if (normalizedStatus === 'active') return 'badge-success';
        if (normalizedStatus === 'completed') return 'badge-secondary';
        if (normalizedStatus === 'discontinued') return 'badge-danger';

        // Lab report status
        if (normalizedStatus === 'normal') return 'badge-success';
        if (normalizedStatus === 'abnormal') return 'badge-warning';
        if (normalizedStatus === 'critical') return 'badge-danger';
        if (normalizedStatus === 'pending') return 'badge-info';
        if (normalizedStatus === 'reviewed') return 'badge-primary';

        // Default
        return 'badge-default';
    }
}
