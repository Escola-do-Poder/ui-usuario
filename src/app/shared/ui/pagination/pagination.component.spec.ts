import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UiPaginationComponent } from './pagination.component';

describe('UiPaginationComponent', () => {
  let fixture: ComponentFixture<UiPaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UiPaginationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UiPaginationComponent);
    fixture.componentRef.setInput('page', 2);
    fixture.componentRef.setInput('totalPages', 3);
    await fixture.whenStable();
  });

  it('emits adjacent page changes and marks the current page live', () => {
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe(value => emitted.push(value));

    const buttons = fixture.nativeElement.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    buttons[0].click();
    buttons[1].click();

    expect(emitted).toEqual([1, 3]);
    expect(fixture.nativeElement.querySelector('[aria-live="polite"]').textContent).toContain('Página 2 de 3');
  });
})
