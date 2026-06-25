import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-card-image',
  imports: [NgOptimizedImage],
  template: `
    <img [ngSrc]="imgSrc()" width="200" height="200" [alt]="imgAlt()" />
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardImageComponent {
  readonly imgSrc = input.required<string>();
  readonly imgAlt = input<string>();
}
