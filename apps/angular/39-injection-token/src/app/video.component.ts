import { Component } from '@angular/core';
import { TimerContainerComponent } from './timer-container.component';
import { TIMER_TOKEN } from './timer-token';

@Component({
  selector: 'app-video',
  imports: [TimerContainerComponent],
  template: `
    <div class="flex gap-2">
      Video Call Timer:
      <p class="italic">(should be the default 1000s)</p>
    </div>
    <timer-container />
  `,
  providers: [
    {
      provide: TIMER_TOKEN,
      useFactory: () => 1000,
    },
  ],
})
export default class VideoComponent {}
