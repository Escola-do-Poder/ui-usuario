import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { UsuarioService } from '../../../services/usuario.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-vinculacoes-rapidas-usuarios',
  imports: [],
  templateUrl: './vinculacoes-rapidas-usuarios.component.html',
  styleUrl: './vinculacoes-rapidas-usuarios.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VinculacoesRapidasUsuariosComponent {
  private readonly _usuariosService = inject(UsuarioService);
  private readonly _usuarios = toSignal(this._usuariosService.listarUsuariosSimplificado(), { initialValue: [] });

  public usuariosOptions = computed(() =>
    this._usuarios().map(usuario => ({
      value: String(usuario.id),
      label: usuario.nome,
    })),
  );
}
