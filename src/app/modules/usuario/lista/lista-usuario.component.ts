import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePlus } from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';
import { TabelaUsuariosComponent } from './components/tabela-usuarios/tabela-usuarios.component';
import { VinculacoesRapidasUsuariosComponent } from './components/vinculacoes-rapidas-usuarios/vinculacoes-rapidas-usuarios.component';
import { UiButtonComponent } from '../../../shared/ui/button/button.component';

@Component({
  selector: 'app-lista-usuario',
  imports: [UiButtonComponent, NgIcon, RouterLink, TabelaUsuariosComponent, VinculacoesRapidasUsuariosComponent],
  templateUrl: './lista-usuario.component.html',
  styleUrl: './lista-usuario.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  viewProviders: [provideIcons({ lucidePlus })],
})
export class ListaUsuario {
  public opcaoSelecionada = signal<'usuarios' | 'perfis'>('usuarios');

  public aoMudarOpcaoSelecionada(opcaoSelecionada: 'usuarios' | 'perfis'): void {
    this.opcaoSelecionada.set(opcaoSelecionada);
  }
}
