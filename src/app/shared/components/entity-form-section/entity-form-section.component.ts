import { Component, input } from '@angular/core';

@Component({
  selector: 'app-entity-form-section',
  templateUrl: './entity-form-section.component.html',
})
export class EntityFormSectionComponent {
  readonly title = input('');
}
