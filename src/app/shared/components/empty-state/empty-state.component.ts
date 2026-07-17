import { Component, input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  templateUrl: './empty-state.component.html',
})
export class EmptyStateComponent {
  readonly title = input('Nenhum resultado encontrado');
  readonly description = input('Ajuste os filtros ou tente novamente.');
}
