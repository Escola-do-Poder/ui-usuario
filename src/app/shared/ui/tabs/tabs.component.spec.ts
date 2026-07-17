import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiTabsComponent } from './tabs.component';

describe('UiTabsComponent', () => {
  let fixture: ComponentFixture<UiTabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiTabsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiTabsComponent);
    fixture.componentRef.setInput('tabs', [
      { label: 'Usuários', value: 'usuarios' },
      { label: 'Perfis', value: 'perfis' },
    ]);
    fixture.componentRef.setInput('selected', 'usuarios');
    await fixture.whenStable();
  });

  it('renders the selected tab with roving tabindex', () => {
    const tabs = fixture.nativeElement.querySelectorAll('[role="tab"]');

    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
    expect(tabs[1].getAttribute('aria-selected')).toBe('false');
    expect(tabs[1].getAttribute('tabindex')).toBe('-1');
  });

  it('emits the next tab on keyboard navigation', () => {
    const emitted: string[] = [];
    fixture.componentInstance.selectedChange.subscribe(value => emitted.push(value));

    const firstTab = fixture.nativeElement.querySelector('[role="tab"]') as HTMLButtonElement;
    firstTab.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));

    expect(emitted).toEqual(['perfis']);
  });
})
