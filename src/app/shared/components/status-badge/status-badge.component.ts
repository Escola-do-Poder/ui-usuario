import { Component, input } from '@angular/core';
import { UiBadgeComponent } from '../../ui/badge/badge.component';
import type { BadgeTone } from '../../ui/badge/badge.component';

@Component({
  selector: 'app-status-badge',
  imports: [UiBadgeComponent],
  templateUrl: './status-badge.component.html',
})
export class StatusBadgeComponent {
  readonly tone = input<BadgeTone>('neutral');
  readonly dot = input(true);
}
