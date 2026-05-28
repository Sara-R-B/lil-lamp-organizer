import { ChangeDetectorRef, Component, input, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PomodoroState } from '../enums';

@Component({
  selector: 'app-pomodoro',
  imports: [FormsModule],
  templateUrl: './pomodoro.html',
  styleUrl: './pomodoro.css',
})
export class Pomodoro {

  @Input() sessions: number = 2;
  @Input() studyMinutes: number = 50;
  @Input() chillMinutes: number = 10;

  currentSession: number = 1;
  PomodoroState = PomodoroState;
  currentState: PomodoroState = PomodoroState.Study;
  currentSessionMinutes: number = 0;
  currentSessionSeconds: number = 0;
  isRunning: boolean = false;
  sessionStarted: boolean = false;
  interval: any;

  constructor(private changeDetectorSvc: ChangeDetectorRef) {
    this.initializePomodoroTimer();
  }

  initializePomodoroTimer() {
    if (!this.sessionStarted) {
      this.currentSessionMinutes = this.studyMinutes - 1;
      this.currentSessionSeconds = 59
    }
  }

  decreaseSessions() {
    this.sessions <= 1 ? 1 : this.sessions--;
  }

  increaseSessions() {
    this.sessions >= 4 ? 4 : this.sessions++;
  }

  decreaseStudyMinutes() {
    this.studyMinutes <= 25 ? 25 : this.studyMinutes -= 10;
  }
  increaseStudyMinutes() {
    this.studyMinutes >= 120 ? 120 : this.studyMinutes += 10;
  }

  decreaseChillMinutes() {
    this.chillMinutes <= 5 ? 5 : this.chillMinutes -= 5;
  }
  increaseChillMinutes() {
    this.chillMinutes >= 30 ? 30 : this.chillMinutes += 5;
  }

  onResetSession() {
    this.sessionStarted = false;
    this.restartPomodoroTimer(PomodoroState.Study, this.studyMinutes);
  }

  onPressed() {
    this.isRunning = !this.isRunning;
  }

  playPressed() {
    this.sessionStarted = true;
    console.log(this.sessionStarted);
    this.interval = setInterval(() => {
      // Fin de la sesión
      if (this.currentSessionMinutes === 0 && this.currentSessionSeconds === 0
      ) {
        // Estamos en la última sesión
        if (this.currentSession === this.sessions) {
          // Terminó el último descanso
          if (this.currentState === PomodoroState.Chill) {
            console.log('Study time is over!!! Go enjoy your life');
            clearInterval(this.interval);
            return;
          }
          // Falta el último descanso
          this.restartPomodoroTimer(
            PomodoroState.Chill,
            this.chillMinutes
          );
          return;
        }

        // Cambio normal de estados
        if (this.currentState === PomodoroState.Study) {
          this.restartPomodoroTimer(
            PomodoroState.Chill,
            this.chillMinutes
          );
        } else {
          // Como el estado anterior era chill ahora se comienza una nueva sesión
          this.currentSession++;
          this.restartPomodoroTimer(
            PomodoroState.Study,
            this.studyMinutes
          );
        }
        return;
      }

      // Manejo del contador
      if (this.currentSessionSeconds === 0) {
        this.currentSessionSeconds = 60;
        this.currentSessionMinutes--;
      }
      this.currentSessionSeconds--;
      this.changeDetectorSvc.markForCheck();
    }, 1000);
  }

  pausePressed() {
    clearInterval(this.interval);
  }

  private restartPomodoroTimer(state: PomodoroState, minutes: number) {
    this.currentSessionSeconds = 59;
    this.currentSessionMinutes = minutes - 1;
    this.currentState = state;
  }

  getFormattedTimer(): string {
    const minutes = this.currentSessionMinutes < 10 ? '0' + this.currentSessionMinutes : this.currentSessionMinutes;
    const seconds = this.currentSessionSeconds < 10 ? '0' + this.currentSessionSeconds : this.currentSessionSeconds;
    return `${minutes}:${seconds}`;
  }
}