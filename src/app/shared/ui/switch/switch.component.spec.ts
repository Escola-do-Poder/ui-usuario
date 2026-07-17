import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiSwitchComponent } from './switch.component';

describe('UiSwitchComponent', () => {
  let fixture: ComponentFixture<UiSwitchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiSwitchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiSwitchComponent);
    fixture.componentRef.setInput('checked', false);
    fixture.componentRef.setInput('ariaLabel', 'Receber notificações');
    await fixture.whenStable();
  });

  it('emits the toggled state and exposes switch semantics', () => {
    const emitted: boolean[] = [];
    fixture.componentInstance.checkedChange.subscribe(value => emitted.push(value));

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();

    expect(emitted).toEqual([true]);
    expect(button.getAttribute('role')).toBe('switch');
    expect(button.getAttribute('aria-label')).toBe('Receber notificações');
  });
})
