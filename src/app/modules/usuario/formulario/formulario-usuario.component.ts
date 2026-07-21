import { Component, effect, inject, input, OnInit, output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ModoFormulario } from '../../../core/types/modo-formulario.type';
import { Usuario } from '../models/usuario';
import { UiButtonComponent } from '../../../shared/ui/button/button.component';
import { UiFormFieldComponent } from '../../../shared/ui/form-field/form-field.component';
import { UiInputDirective } from '../../../shared/ui/input/input.directive';

@Component({
  selector: 'app-formulario-usuario',
  imports: [ReactiveFormsModule, UiButtonComponent, UiFormFieldComponent, UiInputDirective],
  templateUrl: './formulario-usuario.component.html',
  styleUrl: './formulario-usuario.component.scss',
})
export class FormularioUsuario implements OnInit {
  readonly modoFormulario = input.required<ModoFormulario>();
  readonly submeterFormulario = output<FormGroup>();
  readonly usuario = input<Usuario>();
  readonly carregando = input(false);

  formulario!: FormGroup;

  private readonly _formBuilder = inject(FormBuilder);

  constructor() {
    this._criarFormulario();

    effect(() => {
      const usuario = this.usuario();
      if (usuario) {
        this._popularFormulario(usuario);
      }
    });
  }

  ngOnInit(): void {
    if (this.modoFormulario() === 'detalhar') {
      this._desabilitarFormulario();
    }
  }

  aoSubmeter(): void {
    this.submeterFormulario.emit(this.formulario);
  }

  private _criarFormulario(): void {
    this.formulario = this._formBuilder.group({
      nome: [null, [Validators.required, Validators.pattern('[a-zA-ZÀ-ÿ ]*')]],
      cpf: [null, Validators.required],
      rg: [null, Validators.required],
    });
  }

  private _desabilitarFormulario(): void {
    this.formulario.disable();
  }

  private _popularFormulario(usuario: Usuario | undefined): void {
    this.formulario.patchValue({ ...usuario });
  }
}
