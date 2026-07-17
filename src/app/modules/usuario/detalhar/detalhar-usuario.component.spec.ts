import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { DetalharUsuario } from './detalhar-usuario.component';
import { UsuarioService } from '../services/usuario.service';

describe('DetalharUsuario', () => {
  let component: DetalharUsuario;
  let fixture: ComponentFixture<DetalharUsuario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetalharUsuario],
      providers: [
        {
          provide: UsuarioService,
          useValue: {
            buscarUsuario: () =>
              of({
                id: 1,
                nome: 'Usuário de teste',
                cpf: '00000000000',
                rg: '0000000',
                senha: '',
                email: 'teste@example.com',
              }),
          },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetalharUsuario);
    fixture.componentRef.setInput('id', 1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
