import { Component, input } from '@angular/core';

type BadgeVariant = 'default' | 'secondary' | 'success' | 'destructive';

@Component({
  selector: 'app-ui-badge',
  templateUrl: './badge.component.html',
})
export class UiBadgeComponent {
  readonly variant = input<BadgeVariant>('default');
}
