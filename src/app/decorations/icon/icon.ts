import { Component, effect, Signal } from '@angular/core';
import { State } from '../../services/state';
import { combineLatest, Observable } from 'rxjs';
import { PomodoroState } from '../../enums';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.html',
  styleUrl: './icon.css',
})
export class Icon {
  animating: boolean = false;
  lightOn: boolean = false;
  pomodoro: Signal<PomodoroState>;
  constructor(private stateSvc: State) {
    this.pomodoro = this.stateSvc.session;
    effect(() => {
      const pomodoro = this.stateSvc.session();
      const started = this.stateSvc.sessionStarted();

      this.animating = started;

      if (!started) {
        return;
      }

      this.lightOn = pomodoro === PomodoroState.Study;
    });
  }
}
