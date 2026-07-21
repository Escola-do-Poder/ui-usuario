import { Component, booleanAttribute, input } from '@angular/core';

@Component({
  selector: 'app-ui-form-field',
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.scss',
})
export class UiFormFieldComponent {
  readonly invalid = input(false, { transform: booleanAttribute });
}
