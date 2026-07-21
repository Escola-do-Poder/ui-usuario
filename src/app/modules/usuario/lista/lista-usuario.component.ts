import { Component, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus, lucideUsers } from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';
import { TabelaUsuariosComponent } from './components/tabela-usuarios/tabela-usuarios.component';
import { VinculacoesRapidasUsuariosComponent } from './components/vinculacoes-rapidas-usuarios/vinculacoes-rapidas-usuarios.component';
import { UiButtonComponent } from '../../../shared/ui/button/button.component';
import { UiTabsComponent, UiTab } from '../../../shared/ui/tabs/tabs.component';
import { PageHeaderComponent } from '../../../shared/components/page-header/page-header.component';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state.component';
import { FilterBarComponent } from '../../../shared/components/filter-bar/filter-bar.component';
import { UiInputDirective } from '../../../shared/ui/input/input.directive';

@Component({
  selector: 'app-lista-usuario',
  imports: [
    UiButtonComponent,
    UiTabsComponent,
    PageHeaderComponent,
    EmptyStateComponent,
    FilterBarComponent,
    UiInputDirective,
    NgIcon,
    RouterLink,
    TabelaUsuariosComponent,
    VinculacoesRapidasUsuariosComponent,
  ],
  templateUrl: './lista-usuario.component.html',
  styleUrl: './lista-usuario.component.scss',
  viewProviders: [provideIcons({ lucidePlus, lucideUsers })],
})
export class ListaUsuario {
  readonly opcoes: readonly UiTab[] = [
    { label: 'Usuários', value: 'usuarios' },
    { label: 'Perfis', value: 'perfis' },
  ];

  readonly opcaoSelecionada = signal<'usuarios' | 'perfis'>('usuarios');
  readonly filtroNome = signal('');
  readonly filtroAplicado = signal('');

  aoMudarOpcaoSelecionada(opcaoSelecionada: string): void {
    if (opcaoSelecionada === 'usuarios' || opcaoSelecionada === 'perfis') {
      this.opcaoSelecionada.set(opcaoSelecionada);
    }
  }

  aoDigitarFiltro(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.filtroNome.set(event.target.value);
    }
  }

  aplicarFiltro(): void {
    this.filtroAplicado.set(this.filtroNome().trim());
  }

  limparFiltro(): void {
    this.filtroNome.set('');
    this.filtroAplicado.set('');
  }
}
