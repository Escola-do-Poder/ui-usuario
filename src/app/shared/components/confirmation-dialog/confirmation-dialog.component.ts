import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirmation-dialog',
  templateUrl: './confirmation-dialog.component.html',
})
export class ConfirmationDialogComponent {
  readonly open = input(false);
  readonly title = input('');
  readonly description = input('');
  readonly confirm = output<void>();
  readonly cancel = output<void>();
}
