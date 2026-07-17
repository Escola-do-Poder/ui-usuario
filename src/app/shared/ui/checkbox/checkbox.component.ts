import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-checkbox',
  templateUrl: './checkbox.component.html',
})
export class UiCheckboxComponent {
  readonly checked = input(false);
  readonly disabled = input(false);
}
