import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-select',
  templateUrl: './select.component.html',
})
export class UiSelectComponent {
  readonly disabled = input(false);
}
