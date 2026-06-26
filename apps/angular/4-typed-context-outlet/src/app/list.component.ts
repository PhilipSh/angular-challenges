import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  contentChild,
  Directive,
  input,
  TemplateRef,
} from '@angular/core';

export interface ListContext<T> {
  $implicit: T;
  appList: T;
  index: number;
}

@Directive({
  selector: 'ng-template[listTemplateContext]',
  standalone: true,
})
export class ListTemplateContext<T> {
  listTemplateContext = input.required<T[]>();

  static ngTemplateContextGuard<T>(
    dir: ListTemplateContext<T>,
    ctx: unknown,
  ): ctx is ListContext<T> {
    return true;
  }
}

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: 'list',
  template: `
    @for (item of list(); track $index) {
      <ng-container
        *ngTemplateOutlet="
          listTemplateRef() || emptyRef;
          context: { $implicit: item, appList: item, index: $index }
        " />
    }

    <ng-template #emptyRef>No Template</ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
})
export class ListComponent<TItem extends object> {
  list = input.required<TItem[]>();

  listTemplateRef = contentChild('listRef', { read: TemplateRef });
}
