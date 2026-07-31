import { Component } from '@angular/core';
import { State } from '../services/state';
import { combineLatest, Observable } from 'rxjs';
import { PomodoroState } from '../enums';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.html',
  styleUrl: './icon.css',
})
export class Icon {
  animating: boolean = false;
  lightOn: boolean = false;
  pomodoro$: Observable<PomodoroState>;
  constructor(private stateSvc: State) {
    this.pomodoro$ = this.stateSvc.session$;
  }

  ngOnInit() {
    combineLatest([this.stateSvc.session$, this.stateSvc.sessionStarted$]).subscribe(([pomodoro, started]) => {
      this.animating = started
      if (!started) {
        return;
      }

      if (pomodoro === PomodoroState.Study) {
        this.lightOn = true;
      } else {
        this.lightOn = false;
      }
    });
  }
}
