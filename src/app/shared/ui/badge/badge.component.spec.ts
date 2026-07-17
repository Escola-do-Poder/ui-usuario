import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiBadgeComponent } from './badge.component';

@Component({
  imports: [UiBadgeComponent],
  template: `<app-ui-badge tone="success" [dot]="true">Ativo</app-ui-badge>`,
})
class BadgeHostComponent {}

describe('UiBadgeComponent', () => {
  let fixture: ComponentFixture<BadgeHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BadgeHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BadgeHostComponent);
    await fixture.whenStable();
  });

  it('renders a semantic tone and optional status dot', () => {
    const badge = fixture.nativeElement.querySelector('.ui-badge');

    expect(badge.classList.contains('ui-badge--success')).toBe(true);
    expect(badge.querySelector('.ui-badge__dot')).not.toBeNull();
    expect(badge.textContent).toContain('Ativo');
  });
})
