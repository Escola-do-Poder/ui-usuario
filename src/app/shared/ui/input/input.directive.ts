import { Directive, booleanAttribute, input } from '@angular/core';

@Directive({
  selector: 'input[appUiInput], textarea[appUiInput]',
  host: {
    class: 'ui-field',
    '[attr.placeholder]': 'placeholder() || null',
    '[attr.disabled]': 'disabled() ? "" : null',
    '[attr.readonly]': 'readonly() ? "" : null',
    '[attr.aria-invalid]': 'invalid() ? "true" : null',
    '[attr.aria-describedby]': 'describedBy() || null',
    '[class.ui-field--invalid]': 'invalid()',
  },
})
export class UiInputDirective {
  readonly placeholder = input('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly describedBy = input('');
}
