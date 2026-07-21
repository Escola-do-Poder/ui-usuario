import { Component, computed, input, output } from '@angular/core';

export interface UiTab {
  readonly label: string;
  readonly value: string;
  readonly disabled?: boolean;
}

@Component({
  selector: 'app-ui-tabs',
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
})
export class UiTabsComponent {
  readonly tabs = input<readonly UiTab[]>([]);
  readonly selected = input<string | null>(null);
  readonly ariaLabel = input('Navegação por abas');
  readonly selectedChange = output<string>();

  readonly activeValue = computed(() => this.selected() ?? this.tabs()[0]?.value ?? '');

  isSelected(value: string): boolean {
    return this.activeValue() === value;
  }

  selectTab(value: string): void {
    const tab = this.tabs().find(candidate => candidate.value === value);
    if (tab && !tab.disabled && !this.isSelected(value)) {
      this.selectedChange.emit(value);
    }
  }

  onKeydown(event: KeyboardEvent, index: number): void {
    const tabs = this.tabs().filter(tab => !tab.disabled);
    if (!tabs.length) {
      return;
    }

    const currentValue = this.tabs()[index]?.value;
    const currentIndex = Math.max(0, tabs.findIndex(tab => tab.value === currentValue));
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    } else if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }

    event.preventDefault();
    this.selectTab(tabs[nextIndex].value);
  }

  tabId(value: string): string {
    return `ui-tab-${value.replace(/[^a-zA-Z0-9_-]/g, '-')}`;
  }

  panelId(value: string): string {
    return `${this.tabId(value)}-panel`;
  }
}
