import {
  Component,
  DestroyRef,
  ElementRef,
  Renderer2,
  booleanAttribute,
  inject,
  input,
} from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'button[appUiButton], a[appUiButton]',
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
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
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly renderer = inject(Renderer2);
  private readonly destroyRef = inject(DestroyRef);

  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });

  constructor() {
    const unlisten = this.renderer.listen(
      this.elementRef.nativeElement,
      'click',
      (event: Event) => this.preventDisabledActivation(event),
      { capture: true },
    );

    this.destroyRef.onDestroy(unlisten);
  }

  preventDisabledActivation(event: Event): void {
    if (this.loading() || this.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
