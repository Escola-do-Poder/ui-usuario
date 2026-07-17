import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiButtonComponent } from './button.component';

@Component({
  imports: [UiButtonComponent],
  template: `<button appUiButton [loading]="loading()" variant="destructive" type="button">Salvar</button>`,
})
class ButtonHostComponent {
  readonly loading = signal(false);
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
    expect(button.getAttribute('type')).toBe('button');
    expect(button.hasAttribute('disabled')).toBe(false);
  });

  it('exposes a busy state while loading', async () => {
    fixture.componentInstance.loading.set(true);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button');

    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.getAttribute('aria-disabled')).toBe('true');
    expect(button.hasAttribute('disabled')).toBe(true);
  });
})
