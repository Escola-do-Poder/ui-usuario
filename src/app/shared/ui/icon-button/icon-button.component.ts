import { Component, input } from '@angular/core';

type IconButtonVariant = 'primary' | 'ghost' | 'destructive';
type IconButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-ui-icon-button',
  templateUrl: './icon-button.component.html',
})
export class UiIconButtonComponent {
  readonly variant = input<IconButtonVariant>('ghost');
  readonly type = input<IconButtonType>('button');
  readonly loading = input(false);
  readonly disabled = input(false);
  readonly ariaLabel = input('');
}
