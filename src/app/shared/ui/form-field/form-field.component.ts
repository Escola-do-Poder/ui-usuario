import { Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'app-ui-form-field',
  templateUrl: './form-field.component.html',
})
export class UiFormFieldComponent {
  readonly invalid = input(false, { transform: booleanAttribute });
}
