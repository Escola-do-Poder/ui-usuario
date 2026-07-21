import { Component, inject, signal } from '@angular/core';
import { IsActiveMatchOptions, NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideAirplay,
  lucideAlignVerticalJustifyStart,
  lucideBell,
  lucideBookUser,
  lucideChartColumn,
  lucideChevronDown,
  lucideHandPlatter,
  lucideLayoutDashboard,
  lucideLogOut,
  lucidePanelLeft,
  lucideSettings,
  lucideTvMinimal,
  lucideUser,
  lucideUsers,
} from '@ng-icons/lucide';
import { filter, map, startWith } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';
import packageJson from '../../../../../package.json';
import { GrupoNavegacao, ItemNavegacao } from '../models/sidebar.interface';
import { Navegacao } from '../navegacao/navegacao';
import { UiButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, NgIcon, UiButtonComponent],
  styleUrl: './app-shell.component.scss',
  templateUrl: './app-shell.component.html',
  viewProviders: [
    provideIcons({
      lucideAirplay,
      lucideAlignVerticalJustifyStart,
      lucideBell,
      lucideBookUser,
      lucideChartColumn,
      lucideChevronDown,
      lucideHandPlatter,
      lucideLayoutDashboard,
      lucideLogOut,
      lucidePanelLeft,
      lucideSettings,
      lucideTvMinimal,
      lucideUser,
      lucideUsers,
    }),
  ],
})
export class AppShellComponent {
  public readonly currentYear = new Date().getFullYear();
  public readonly appVersion = packageJson.version;
  public readonly sidebarCollapsed = signal(false);
  public readonly mobileSidebarOpen = signal(false);
  public readonly userMenuOpen = signal(false);
  public gruposNavegacao: GrupoNavegacao[] = Navegacao;

  private readonly router = inject(Router);
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.router.url),
      startWith(this.router.url),
    ),
    { initialValue: this.router.url },
  );

  toggleSidebar(): void {
    this.sidebarCollapsed.update(collapsed => !collapsed);
  }

  toggleMobileSidebar(): void {
    this.mobileSidebarOpen.update(open => !open);
  }

  closeMobileSidebar(): void {
    this.mobileSidebarOpen.set(false);
  }

  toggleUserMenu(): void {
    this.userMenuOpen.update(open => !open);
  }

  closeUserMenu(): void {
    this.userMenuOpen.set(false);
  }

  isRotaAtiva(rota?: string): boolean {
    this.currentUrl();
    if (!rota) {
      return false;
    }

    const matchOptions: IsActiveMatchOptions =
      rota === '/'
        ? { paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' }
        : { paths: 'subset', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' };

    return this.router.isActive(this.router.createUrlTree([rota]), matchOptions);
  }

  isItemAtivo(item: ItemNavegacao): boolean {
    return this.isRotaAtiva(item.rota) || item.submenus?.some(submenu => this.isRotaAtiva(submenu.rota)) === true;
  }
}
