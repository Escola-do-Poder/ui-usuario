import { Component, input } from '@angular/core';

@Component({
  selector: 'app-ui-skeleton',
  templateUrl: './skeleton.component.html',
  styleUrl: './skeleton.component.scss',
})
export class UiSkeletonComponent {
  readonly size = input('block');
  readonly width = input('100%');
  readonly height = input('1rem');
}
