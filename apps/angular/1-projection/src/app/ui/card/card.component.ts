import { NgTemplateOutlet } from '@angular/common';
import {
  AfterContentInit,
  Component,
  contentChild,
  input,
  output,
  TemplateRef,
} from '@angular/core';
import { ListItemDirective } from '../list-item/list-item.directive';

@Component({
  selector: 'app-card',
  template: `
    <div class="flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4">
      <ng-content select="app-card-image"></ng-content>

      <section>
        @for (item of list(); track item) {
          <ng-container
            [ngTemplateOutlet]="itemTml()"
            [ngTemplateOutletContext]="{ $implicit: item }"></ng-container>
        }
      </section>

      <button
        class="rounded-sm border border-blue-500 bg-blue-300 p-2"
        (click)="onAdd.emit()">
        Add
      </button>
    </div>
  `,
  imports: [NgTemplateOutlet],
})
export class CardComponent implements AfterContentInit {
  readonly list = input<any[] | null>(null);

  readonly onAdd = output<void>();

  readonly itemTml = contentChild.required(ListItemDirective, {
    read: TemplateRef,
  });

  ngAfterContentInit(): void {
    console.log(this.itemTml());
  }
}
