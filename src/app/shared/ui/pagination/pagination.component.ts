import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-pagination',
  templateUrl: './pagination.component.html',
})
export class UiPaginationComponent {
  readonly page = input(1);
  readonly totalPages = input(1);
}
