import { Component, computed, inject } from '@angular/core';
import { UsuarioService } from '../../../services/usuario.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { UiFormFieldComponent } from '../../../../../shared/ui/form-field/form-field.component';
import { UiSelectComponent } from '../../../../../shared/ui/select/select.component';

@Component({
  selector: 'app-vinculacoes-rapidas-usuarios',
  imports: [UiFormFieldComponent, UiSelectComponent],
  templateUrl: './vinculacoes-rapidas-usuarios.component.html',
  styleUrl: './vinculacoes-rapidas-usuarios.component.scss',
})
export class VinculacoesRapidasUsuariosComponent {
  private readonly _usuariosService = inject(UsuarioService);
  private readonly _usuarios = toSignal(this._usuariosService.listarUsuariosSimplificado(), { initialValue: [] });

  readonly usuariosOptions = computed(() =>
    this._usuarios().map(usuario => ({
      value: String(usuario.id),
      label: usuario.nome,
    })),
  );
}
