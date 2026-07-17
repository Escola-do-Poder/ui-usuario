import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { EditarUsuario } from './editar-usuario.component';
import { UsuarioService } from '../services/usuario.service';

describe('EditarUsuario', () => {
  let component: EditarUsuario;
  let fixture: ComponentFixture<EditarUsuario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarUsuario],
      providers: [
        provideRouter([]),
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

    fixture = TestBed.createComponent(EditarUsuario);
    fixture.componentRef.setInput('id', 1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
