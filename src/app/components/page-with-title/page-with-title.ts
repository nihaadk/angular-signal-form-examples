import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page-with-title',
  templateUrl: './page-with-title.html',
})
export class PageWithTitleComponent {
  title = input.required<string>();
}
