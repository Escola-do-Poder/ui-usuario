import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { ListaUsuario } from './lista-usuario.component';
import { Usuario, UsuarioSimplificado } from '../models/usuario';
import { UsuarioService } from '../services/usuario.service';

describe('ListaUsuario', () => {
  let component: ListaUsuario;
  let fixture: ComponentFixture<ListaUsuario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaUsuario],
      providers: [
        provideRouter([]),
        {
          provide: UsuarioService,
          useValue: {
            listarUsuarios: () => of([] as Usuario[]),
            listarUsuariosSimplificado: () => of([] as UsuarioSimplificado[]),
          },
        },
      ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaUsuario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
