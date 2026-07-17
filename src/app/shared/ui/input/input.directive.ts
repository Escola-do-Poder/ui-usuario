import { Directive, input } from '@angular/core';

@Directive({
  selector: 'input[appUiInput], textarea[appUiInput]',
  host: {
    class: 'h-10 w-full rounded-md border border-border bg-background px-3 text-sm outline-none',
    '[attr.placeholder]': 'placeholder() || null',
    '[attr.disabled]': 'disabled() ? "" : null',
  },
})
export class UiInputDirective {
  readonly placeholder = input('');
  readonly disabled = input(false);
}
