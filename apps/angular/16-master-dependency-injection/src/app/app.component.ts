import { TableComponent } from '@angular-challenges/shared/ui';
import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  inject,
  input,
  OnInit,
} from '@angular/core';
import { CurrencyPipe } from './currency.pipe';
import { CurrencyService } from './currency.service';
import { Product, products } from './product.model';

interface ProductContext {
  $implicit: Product;
}

@Directive({
  selector: '[currencyCode]',
})
export class CurrencyCodeDirective implements OnInit {
  private currencyService = inject(CurrencyService);

  currencyCode = input.required<string>();

  ngOnInit(): void {
    this.currencyService.patchState({
      code: this.currencyCode(),
    });
  }
}

@Directive({
  // eslint-disable-next-line @angular-eslint/directive-selector
  selector: 'ng-template[product]',
})
export class ProductDirective {
  static ngTemplateContextGuard(
    dir: ProductDirective,
    ctx: unknown,
  ): ctx is ProductContext {
    return true;
  }
}

@Component({
  imports: [
    TableComponent,
    CurrencyPipe,
    AsyncPipe,
    ProductDirective,
    CurrencyCodeDirective,
  ],
  providers: [CurrencyService],
  selector: 'app-root',
  template: `
    <table [items]="products">
      <ng-template #header>
        <tr>
          @for (col of displayedColumns; track $index) {
            <th>
              {{ col }}
            </th>
          }
        </tr>
      </ng-template>
      <ng-template #body product let-product>
        <tr>
          <td>{{ product.name }}</td>
          <td [currencyCode]="product.currencyCode">
            {{ product.priceA | currency | async }}
          </td>
          <td [currencyCode]="product.currencyCode">
            {{ product.priceB | currency | async }}
          </td>
          <td [currencyCode]="product.currencyCode">
            {{ product.priceC | currency | async }}
          </td>
        </tr>
      </ng-template>
    </table>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  products = products;
  displayedColumns = ['name', 'priceA', 'priceB', 'priceC'];
}
