import { Component, input } from '@angular/core';

export type BadgeTone = 'neutral' | 'info' | 'success' | 'warning' | 'destructive';

@Component({
  selector: 'app-ui-badge',
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
})
export class UiBadgeComponent {
  readonly tone = input<BadgeTone>('neutral');
  readonly dot = input(false);
}
