import { Component, computed, inject, input, signal } from '@angular/core';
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
import { UiTableComponent } from '../../../../../shared/ui/table/table.component';
import { DataTableToolbarComponent } from '../../../../../shared/components/data-table-toolbar/data-table-toolbar.component';
import { EmptyStateComponent } from '../../../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-tabela-usuarios',
  imports: [
    CpfPipe,
    NgIcon,
    UiSkeletonComponent,
    UiButtonComponent,
    UiTableComponent,
    DataTableToolbarComponent,
    EmptyStateComponent,
    RouterLink,
  ],
  templateUrl: './tabela-usuarios.component.html',
  styleUrl: './tabela-usuarios.component.scss',
  viewProviders: [provideIcons({ lucideTrash2, lucideUserPen, lucideUserSearch })],
})
export class TabelaUsuariosComponent {
  readonly filtroNome = input('');
  readonly quantidadeSkeletons = Array.from({ length: 4 });
  readonly usuarios = computed(() => (this._usuariosResource.hasValue() ? this._usuariosResource.value() : []));
  readonly usuariosVisiveis = computed(() => {
    const filtro = this.filtroNome().trim().toLocaleLowerCase();
    return filtro ? this.usuarios().filter(usuario => usuario.nome.toLocaleLowerCase().includes(filtro)) : this.usuarios();
  });

  private readonly _recarregarResource = signal(0);
  private readonly _usuarioService = inject(UsuarioService);
  private readonly _usuariosResource = rxResource({
    params: () => ({ reloadVersion: this._recarregarResource() }),
    stream: () => this._usuarioService.listarUsuarios(),
    defaultValue: [] as Usuario[],
  });

  readonly carregamentoInicial = computed(() => this._usuariosResource.status() === 'loading');

  excluirUsuario(id: number): void {
    this._usuarioService.deletarUsuario(id).subscribe({
      next: () => {
        toast.success('Usuário deletado com sucesso!');
        this._recarregarResource.update(vezes => vezes + 1);
      },
    });
  }

  recarregarUsuarios(): void {
    this._recarregarResource.update(vezes => vezes + 1);
  }
}
