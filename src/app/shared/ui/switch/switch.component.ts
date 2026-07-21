import { Component, booleanAttribute, input, output } from '@angular/core';

@Component({
  selector: 'app-ui-switch',
  templateUrl: './switch.component.html',
  styleUrl: './switch.component.scss',
})
export class UiSwitchComponent {
  readonly checked = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly ariaLabel = input('');
  readonly checkedChange = output<boolean>();

  toggle(): void {
    if (!this.disabled()) {
      this.checkedChange.emit(!this.checked());
    }
  }
}
