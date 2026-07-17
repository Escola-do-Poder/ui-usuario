import { Component, computed, input } from '@angular/core';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';
type ButtonType = 'button' | 'submit' | 'reset';

@Component({
  selector: 'app-ui-button, [appUiButton]',
  templateUrl: './button.component.html',
  host: {
    class:
      'inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50',
    '[class.bg-primary]': `variant() === 'primary'`,
    '[class.text-primary-foreground]': `variant() === 'primary'`,
    '[class.bg-secondary]': `variant() === 'secondary'`,
    '[class.text-secondary-foreground]': `variant() === 'secondary'`,
    '[class.bg-transparent]': `variant() === 'ghost'`,
    '[class.text-foreground]': `variant() === 'ghost'`,
    '[class.hover:bg-accent]': `variant() === 'ghost'`,
    '[class.text-destructive]': `variant() === 'destructive'`,
    '[class.border]': `variant() !== 'ghost'`,
    '[class.border-border]': `variant() !== 'ghost'`,
    '[attr.type]': 'type()',
    '[attr.disabled]': 'loading() || disabled() ? "" : null',
  },
})
export class UiButtonComponent {
  readonly variant = input<ButtonVariant>('primary');
  readonly type = input<ButtonType>('button');
  readonly loading = input(false);
  readonly disabled = input(false);

  readonly styleClass = computed(() => this.variant());
}
