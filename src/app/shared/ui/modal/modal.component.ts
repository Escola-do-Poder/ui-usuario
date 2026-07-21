import { DOCUMENT } from '@angular/common';
import { Component, ElementRef, booleanAttribute, effect, inject, input, output, viewChild } from '@angular/core';

@Component({
  selector: 'app-ui-modal',
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
})
export class UiModalComponent {
  readonly open = input(false, { transform: booleanAttribute });
  readonly labelledBy = input('');
  readonly ariaLabel = input('');
  readonly cancel = output<void>();
  readonly closed = output<void>();

  private readonly dialog = viewChild<ElementRef<HTMLDialogElement>>('dialog');
  private readonly document = inject(DOCUMENT);
  private restoreTarget: HTMLElement | null = null;

  constructor() {
    effect(() => {
      const dialog = this.dialog()?.nativeElement;
      if (!dialog) {
        return;
      }

      if (this.open() && !dialog.open) {
        this.restoreTarget = this.document.activeElement instanceof HTMLElement ? this.document.activeElement : null;
        dialog.showModal();
      } else if (!this.open() && dialog.open) {
        dialog.close();
      }
    });
  }

  onCancel(event: Event): void {
    event.preventDefault();
    this.cancel.emit();
    this.closeDialog();
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.cancel.emit();
      this.closeDialog();
    }
  }

  onDialogClosed(): void {
    this.closed.emit();
    this.restoreTarget?.focus();
    this.restoreTarget = null;
  }

  private closeDialog(): void {
    this.dialog()?.nativeElement.close();
  }
}
