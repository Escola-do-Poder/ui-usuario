import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiButtonComponent } from './button.component';
import type { ButtonSize } from './button.component';

@Component({
  imports: [UiButtonComponent],
  template: `
    <button
      appUiButton
      [loading]="loading()"
      [disabled]="disabled()"
      [size]="size()"
      variant="destructive"
      type="button"
      (click)="recordActivation()"
    >
      <span appUiButtonIcon data-testid="start-icon">Start</span>
      <span data-testid="button-label">Salvar</span>
      <span appUiButtonIconEnd data-testid="end-icon">End</span>
    </button>

    <button appUiButton type="button" aria-label="Abrir ações">
      <span appUiButtonIcon data-testid="icon-only">Only icon</span>
    </button>

    <a
      appUiButton
      href="/usuarios"
      [loading]="linkLoading()"
      [disabled]="linkDisabled()"
      (click)="recordActivation()"
    >
      Abrir usuários
    </a>
  `,
})
class ButtonHostComponent {
  readonly loading = signal(false);
  readonly disabled = signal(false);
  readonly linkLoading = signal(false);
  readonly linkDisabled = signal(false);
  readonly size = signal<ButtonSize>('md');
  activationCount = 0;

  recordActivation(): void {
    this.activationCount += 1;
  }
}

describe('UiButtonComponent', () => {
  let fixture: ComponentFixture<ButtonHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ButtonHostComponent);
    await fixture.whenStable();
  });

  it('applies the typed variant and preserves native button semantics', () => {
    const button = fixture.nativeElement.querySelector('button');

    expect(button.classList.contains('ui-button--destructive')).toBe(true);
    expect(button.classList.contains('ui-button--md')).toBe(false);
    expect(button.getAttribute('type')).toBe('button');
    expect(button.hasAttribute('disabled')).toBe(false);
    expect(button.querySelector('[data-testid="button-label"]')?.textContent).toContain('Salvar');
  });

  it('applies the large size class', async () => {
    fixture.componentInstance.size.set('lg');
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button');

    expect(button.classList.contains('ui-button--lg')).toBe(true);
  });

  it('projects leading and trailing icons exactly once', () => {
    const button = fixture.nativeElement.querySelector('button');

    expect(button.querySelectorAll('[data-testid="start-icon"]').length).toBe(1);
    expect(button.querySelectorAll('[data-testid="end-icon"]').length).toBe(1);
    expect(button.querySelector('.ui-button__icon--start')?.textContent).toContain('Start');
    expect(button.querySelector('.ui-button__icon--end')?.textContent).toContain('End');
  });

  it('keeps an accessible name for icon-only actions', () => {
    const buttons = fixture.nativeElement.querySelectorAll('button');
    const iconOnlyButton = buttons[1];

    expect(iconOnlyButton.getAttribute('aria-label')).toBe('Abrir ações');
    expect(iconOnlyButton.querySelector('[data-testid="icon-only"]')).not.toBeNull();
  });

  it('exposes a busy state and renders an internal spinner while loading', async () => {
    fixture.componentInstance.loading.set(true);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button');
    const spinner = button.querySelector('.ui-button__spinner');

    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(button.hasAttribute('disabled')).toBe(true);
    expect(spinner?.getAttribute('aria-hidden')).toBe('true');
    expect(button.querySelector('[data-testid="button-label"]')?.textContent).toContain('Salvar');
  });

  it('prevents button activation while disabled or loading', async () => {
    const button = fixture.nativeElement.querySelector('button');

    fixture.componentInstance.loading.set(true);
    await fixture.whenStable();
    button.click();
    expect(fixture.componentInstance.activationCount).toBe(0);

    fixture.componentInstance.loading.set(false);
    fixture.componentInstance.disabled.set(true);
    await fixture.whenStable();
    button.click();
    expect(fixture.componentInstance.activationCount).toBe(0);
  });

  it('preserves enabled anchor navigation attributes', () => {
    const link = fixture.nativeElement.querySelector('a');

    expect(link.getAttribute('href')).toBe('/usuarios');
    expect(link.hasAttribute('aria-disabled')).toBe(false);
  });

  it('prevents disabled anchor activation without removing navigation attributes', async () => {
    const link = fixture.nativeElement.querySelector('a');
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });

    fixture.componentInstance.linkDisabled.set(true);
    await fixture.whenStable();
    link.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(fixture.componentInstance.activationCount).toBe(0);
    expect(link.getAttribute('href')).toBe('/usuarios');
    expect(link.getAttribute('aria-disabled')).toBe('true');
  });
});
