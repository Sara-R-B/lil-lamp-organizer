import { ChangeDetectorRef, Component, Signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PomodoroState } from '../../enums';
import { State } from '../../services/state';
import { Vr } from '../../decorations/vr/vr';

@Component({
  selector: 'app-pomodoro',
  imports: [FormsModule,Vr],
  templateUrl: './pomodoro.html',
  styleUrl: './pomodoro.css',
})
export class Pomodoro {
  //#region Variables
  sessions: number = 2;  // Variable que indica el número de sesiones de estudio a realizar. Se obtiene desde el form con el binding. Por defecto son 2 sesiones
  studyMinutes: number = 50;  // Variable que indica el tiempo de la sesión de estudio. Se obtiene desde el form con el binding. Por defecto son 50 minutos
  chillMinutes: number = 10;  // Variable que indica el tiempo de la sesión de descanso. Se obtiene desde el form con el binding. Por defecto son 10 minutos



  // studyMinutes: number = 1;  // Variable que indica el tiempo de la sesión de estudio. Se obtiene desde el form con el binding. Por defecto son 50 minutos
  // chillMinutes: number = 1;  // Variable que indica el tiempo de la sesión de descanso. Se obtiene desde el form con el binding. Por defecto son 10 minutos

  PomodoroState = PomodoroState;  // Variable contenedora del enum con los estados de pomodoro
  currentSession: number = 1; // Variable que almacena la sesión actual de pomodoro
  currentSessionMinutes: number = 0;  // Variable que almacena los minutos que faltan para acabar la sesión
  currentSessionSeconds: number = 0;  // Variable que almacena los segundos que faltan para acabar la sesión
  isRunning: boolean = false; // Variable booleana si la sesión de estudio está activa
  sessionStarted: boolean = false;  // Variable booleana que indica si se ha iniciado la sesión de estudio
  interval: any;  // Variable que almacena el intervalo de la sesión
  currentState: Signal<PomodoroState>;  // Variable que almacena el estado de la sesión actual. Empieza con la sesión de estudio
  isFinished: boolean = false;
  private uiSound = new Audio('sounds/PomodoroSound.mp3');
  //#endregion Variables

  /**
   * 
   * @param changeDetectorSvc Servicio que detecta los cambios durante el intervalo
   * 
   * Constructor de la clase con la inyección del servicio necesario
   */
  constructor(private changeDetectorSvc: ChangeDetectorRef, private stateSvc: State) {
    this.initializePomodoroTimer();
    this.currentState = this.stateSvc.session;
  }

  /**
   * Método para inicializar el temporizador
   */
  initializePomodoroTimer() {
    if (!this.sessionStarted) {
      this.currentSessionMinutes = this.studyMinutes - 1;
      this.currentSessionSeconds = 59
    }
  }

  /**
   * Método para decrementar el número de sesiones con un mínimo de 1 sesión
   */
  decreaseSessions() {
    this.sessions <= 1 ? 1 : this.sessions--;
  }

  /**
   * Método para incrementar el número de sesiones con un máximo de 4 sesiones seguidas
   */
  increaseSessions() {
    this.sessions >= 4 ? 4 : this.sessions++;
  }

  /**
   * Método para decrementar los minutos de la sesión de estudio de 10 en 10 minutos teniendo como mínimo 25 minutos de estudio
   */
  decreaseStudyMinutes() {
    this.studyMinutes <= 25 ? 25 : this.studyMinutes -= 5;
  }

  /**
   * Método para incrementar los minutos de la sesión de estudio de 10 en 10 minutos teniendo como máximo 120 minutos (2 horas) de estudio
   */
  increaseStudyMinutes() {
    this.studyMinutes >= 120 ? 120 : this.studyMinutes += 5;
  }

  /**
   * Método para decrementar los minutos de la sesión de descanso de 5 en 5 minutos teniendo como mínimo 5 minutos de descanso
   */
  decreaseChillMinutes() {
    this.chillMinutes <= 5 ? 5 : this.chillMinutes -= 5;
  }

  /**
   * Método para incrementar los minutos de la sesión de descanso de 5 en 5 minutos teniendo como máximo 30 minutos de descanso
   */
  increaseChillMinutes() {
    this.chillMinutes >= 30 ? 30 : this.chillMinutes += 5;
  }

  /**
   * Método para reiniciar la sesión pomodoro
   */
  onResetSession() {
    this.sessionStarted = false;
    this.stateSvc.setSessionStarted(false);
    this.restartPomodoroTimer(PomodoroState.Study, this.studyMinutes);
  }

  /**
   * Método para indicar que se pausa o reanuda la sesión
   */
  onPressed() {
    this.isRunning = !this.isRunning;
  }

  /**
   * Método para indicar que se inicia la sesión
   */
  playPressed() {
    this.sessionStarted = true;
    this.stateSvc.setSessionStarted(true);
    this.interval = setInterval(() => {
      // Fin de la sesión actual (estudio-chill)
      if (this.currentSessionMinutes === 0 && this.currentSessionSeconds === 0) {
        this.uiSound.currentTime = 0;
        this.uiSound.play();
        // Última sesión de todas
        if (this.currentSession === this.sessions) {
          // Fin del último descanso => Fin de toda la sesión pomodoro
          if (this.stateSvc.getSessionState() === PomodoroState.Chill) {
            this.endPomodoroTimer();
            return;
          }
          // Falta el último descanso => Se camabia el estado actual y se inicia el último descanso
          this.restartPomodoroTimer(
            PomodoroState.Chill,
            this.chillMinutes
          );
          return;
        }

        // Fin de la sesión actual de estudio => Se inicia la correspondiente sesión de descanso
        if (this.stateSvc.getSessionState() === PomodoroState.Study) {
          this.restartPomodoroTimer(
            PomodoroState.Chill,
            this.chillMinutes
          );
        }
        // Fin de la sesión (estudio-chill) actual => Se inicia una nueva sesión
        else {
          this.currentSession++;
          this.restartPomodoroTimer(
            PomodoroState.Study,
            this.studyMinutes
          );
        }
        return;
      }
      // Si se está en mitad de una sesión => Se actualiza el temporizador detectando los cambios para cambiar la iterfaz
      if (this.currentSessionSeconds === 0) {
        this.currentSessionSeconds = 60;
        this.currentSessionMinutes--;
      }
      this.currentSessionSeconds--;
      this.changeDetectorSvc.markForCheck();
    }, 1000);
  }

  private endPomodoroTimer() {
    this.stateSvc.setSessionState(PomodoroState.Study);
    clearInterval(this.interval);
    this.sessionStarted = false;
    this.stateSvc.setSessionStarted(false);
    this.isRunning = false;
    this.isFinished = true;
    this.currentSession = 1;
    this.initializePomodoroTimer();
  }

  /**
   * Método para pausar el temporizador de la sesión actual 
  */
  pausePressed() {
    clearInterval(this.interval);
  }

  /**
   * 
   * @param state Estado al que se quiere cambiar el temporizador
   * @param minutes Minutos a los que se quiere ajustar el temporizador
   * 
   * Método para reiniciar el temporizador pomodoro
   */
  private restartPomodoroTimer(state: PomodoroState, minutes: number) {
    this.currentSessionSeconds = 59;
    this.currentSessionMinutes = minutes - 1;
    this.stateSvc.setSessionState(state);
  }

  /**
   * 
   * @returns Devuelve el temporizador con el formato a enseñar correcto
   * 
   * Método para formatear la visualización del temporizador
   */
  getFormattedTimer(): string {
    const minutes = this.currentSessionMinutes < 10 ? '0' + this.currentSessionMinutes : this.currentSessionMinutes;
    const seconds = this.currentSessionSeconds < 10 ? '0' + this.currentSessionSeconds : this.currentSessionSeconds;
    return `${minutes}:${seconds}`;
  }
}