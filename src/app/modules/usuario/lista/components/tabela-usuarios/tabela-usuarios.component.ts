import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideTrash2, lucideUserPen, lucideUserSearch } from '@ng-icons/lucide';
import { CpfPipe } from '@shared/pipes/cpf.pipe';
import { Usuario } from '../../../models/usuario';
import { UsuarioService } from '../../../services/usuario.service';
import { toast } from 'ngx-sonner';
import { RouterLink } from '@angular/router';
import { rxResource } from '@angular/core/rxjs-interop';
import { UiSkeletonComponent } from '../../../../../shared/ui/skeleton/skeleton.component';
import { UiButtonComponent } from '../../../../../shared/ui/button/button.component';

@Component({
  selector: 'app-tabela-usuarios',
  imports: [CpfPipe, NgIcon, UiSkeletonComponent, RouterLink, UiButtonComponent],
  templateUrl: './tabela-usuarios.component.html',
  styleUrl: './tabela-usuarios.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  viewProviders: [provideIcons({ lucideTrash2, lucideUserPen, lucideUserSearch })],
})
export class TabelaUsuariosComponent {
  public quantidadeSkeletons = Array.from({ length: 4 });
  public usuarios = computed(() => (this._usuariosResource.hasValue() ? this._usuariosResource.value() : []));

  private readonly _recarregarResource = signal(0);
  private readonly _usuarioService = inject(UsuarioService);
  private readonly _usuariosResource = rxResource({
    params: () => ({ reloadVersion: this._recarregarResource() }),
    stream: () => this._usuarioService.listarUsuarios(),
    defaultValue: [] as Usuario[],
  });

  public carregamentoInicial = computed(() => this._usuariosResource.status() === 'loading');

  public excluirUsuario(id: number): void {
    this._usuarioService.deletarUsuario(id).subscribe({
      next: () => {
        toast.success('Usuário deletado com sucesso!');
        this._recarregarResource.update(vezes => vezes + 1);
      },
    });
  }

  public recarregarUsuarios(): void {
    this._recarregarResource.update(vezes => vezes + 1);
  }
}
