import { Component, booleanAttribute, input } from '@angular/core';

type IconButtonVariant = 'primary' | 'ghost' | 'destructive';
type IconButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-ui-icon-button',
  templateUrl: './icon-button.component.html',
  styleUrl: './icon-button.component.scss',
})
export class UiIconButtonComponent {
  readonly variant = input<IconButtonVariant>('ghost');
  readonly type = input<IconButtonType>('button');
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input.required<string>();
}
