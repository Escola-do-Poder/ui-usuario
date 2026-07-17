import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-modal',
  templateUrl: './modal.component.html',
})
export class UiModalComponent {
  readonly open = input(false);
}
