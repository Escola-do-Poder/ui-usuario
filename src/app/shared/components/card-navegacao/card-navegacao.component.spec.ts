import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CardNavegacaoComponent } from './card-navegacao.component';

describe('CardsNavegacao', () => {
  let component: CardNavegacaoComponent;
  let fixture: ComponentFixture<CardNavegacaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardNavegacaoComponent],
      providers: [provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardNavegacaoComponent);
    fixture.componentRef.setInput('rotaNavegacao', '/');
    fixture.componentRef.setInput('tituloCard', 'Card');
    fixture.componentRef.setInput('descricaoCard', 'Descrição');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
