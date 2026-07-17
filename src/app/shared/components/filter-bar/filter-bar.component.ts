import { Component, input } from '@angular/core';

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.component.html',
})
export class FilterBarComponent {
  readonly ariaLabel = input('Filtros');
}
