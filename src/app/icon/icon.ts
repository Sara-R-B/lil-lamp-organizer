import { Component } from '@angular/core';
import { State } from '../services/state';
import { Observable } from 'rxjs';
import { PomodoroState } from '../enums';

@Component({
  selector: 'app-icon',
  imports: [],
  templateUrl: './icon.html',
  styleUrl: './icon.css',
})
export class Icon {
  animating: boolean = false;
  pomodoro$: Observable<PomodoroState>;
  constructor(private stateSvc: State) {
    this.pomodoro$ = this.stateSvc.session$;
  }

  ngOnInit() {
    this.stateSvc.session$.subscribe(() => {
      this.animating = false;

      setTimeout(() => {
        this.animating = true;
      })
    });
  }
}
