import { Directive, booleanAttribute, input } from '@angular/core';

@Directive({
  selector: 'select[appUiSelect]',
  host: {
    class: 'ui-field ui-select',
    '[attr.disabled]': 'disabled() ? "" : null',
    '[attr.aria-invalid]': 'invalid() ? "true" : null',
    '[attr.aria-describedby]': 'describedBy() || null',
    '[class.ui-field--invalid]': 'invalid()',
  },
})
export class UiSelectComponent {
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly invalid = input(false, { transform: booleanAttribute });
  readonly describedBy = input('');
}
