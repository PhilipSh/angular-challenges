import { Component } from '@angular/core';
import { TimerContainerComponent } from './timer-container.component';
import { TIMER_TOKEN } from './timer-token';

@Component({
  selector: 'app-phone',
  imports: [TimerContainerComponent],
  template: `
    <div class="flex gap-2">
      Phone Call Timer:
      <p class="italic">(should be 2000s)</p>
    </div>
    <timer-container />
  `,
  providers: [
    {
      provide: TIMER_TOKEN,
      useFactory: () => 2000,
    },
  ],
})
export default class PhoneComponent {}
