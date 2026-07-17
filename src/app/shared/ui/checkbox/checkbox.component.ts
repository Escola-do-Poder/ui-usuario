import { Directive, booleanAttribute, input, output } from '@angular/core';

@Directive({
  selector: 'input[type="checkbox"][appUiCheckbox]',
  host: {
    class: 'ui-checkbox',
    '[attr.disabled]': 'disabled() ? "" : null',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '(change)': 'onChange($event)',
  },
})
export class UiCheckboxComponent {
  readonly checked = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly checkedChange = output<boolean>();

  onChange(event: Event): void {
    const target = event.target;
    if (target instanceof HTMLInputElement) {
      this.checkedChange.emit(target.checked);
    }
  }
}
