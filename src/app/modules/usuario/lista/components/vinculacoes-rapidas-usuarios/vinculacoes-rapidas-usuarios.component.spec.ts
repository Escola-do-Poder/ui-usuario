import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { VinculacoesRapidasUsuariosComponent } from './vinculacoes-rapidas-usuarios.component';

describe('VinculacoesRapidasUsuariosComponent', () => {
  let component: VinculacoesRapidasUsuariosComponent;
  let fixture: ComponentFixture<VinculacoesRapidasUsuariosComponent>;
  let httpTestingController: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VinculacoesRapidasUsuariosComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    })
    .compileComponents();

    fixture = TestBed.createComponent(VinculacoesRapidasUsuariosComponent);
    httpTestingController = TestBed.inject(HttpTestingController);
    const request = httpTestingController.expectOne('http://localhost:3000/usuarios/simplificado');
    expect(request.request.method).toBe('GET');
    request.flush([]);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => httpTestingController.verify());

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
