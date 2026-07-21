import { Component, booleanAttribute, input, output } from '@angular/core';
import { UiButtonComponent } from '../../ui/button/button.component';
import { UiModalComponent } from '../../ui/modal/modal.component';

@Component({
  selector: 'app-confirmation-dialog',
  imports: [UiButtonComponent, UiModalComponent],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss',
})
export class ConfirmationDialogComponent {
  readonly open = input(false, { transform: booleanAttribute });
  readonly title = input('');
  readonly description = input('');
  readonly confirm = output<void>();
  readonly cancel = output<void>();
  readonly closed = output<void>();

  onConfirm(): void {
    this.confirm.emit();
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
