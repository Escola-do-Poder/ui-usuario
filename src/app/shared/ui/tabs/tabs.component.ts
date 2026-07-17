import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-tabs',
  templateUrl: './tabs.component.html',
})
export class UiTabsComponent {
  readonly tabs = input<Array<{ label: string; value: string }>>([]);
}
