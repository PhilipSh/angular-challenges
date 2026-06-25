import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval } from 'rxjs';
import { TIMER_TOKEN } from './timer-token';

@Component({
  selector: 'timer',
  template: `
    Timer running {{ timerSig() }}
  `,
})
export class TimerComponent {
  private timer = inject(TIMER_TOKEN);

  timerSig = toSignal(interval(this.timer));
}
