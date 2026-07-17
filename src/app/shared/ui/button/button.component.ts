import { Directive, booleanAttribute, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Directive({
  selector: 'button[appUiButton], a[appUiButton]',
  host: {
    class: 'ui-button',
    '[class.ui-button--primary]': `variant() === 'primary'`,
    '[class.ui-button--secondary]': `variant() === 'secondary'`,
    '[class.ui-button--ghost]': `variant() === 'ghost'`,
    '[class.ui-button--destructive]': `variant() === 'destructive'`,
    '[class.ui-button--success]': `variant() === 'success'`,
    '[class.ui-button--sm]': `size() === 'sm'`,
    '[class.ui-button--lg]': `size() === 'lg'`,
    '[attr.disabled]': 'loading() || disabled() ? "" : null',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.aria-disabled]': 'loading() || disabled() ? "true" : null',
    '(click)': 'preventDisabledActivation($event)',
  },
})
export class UiButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  preventDisabledActivation(event: Event): void {
    if (this.loading() || this.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
