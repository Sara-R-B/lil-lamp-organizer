import { CommonModule } from "@angular/common";
import { Component, OnInit, OnDestroy, Signal, signal, ChangeDetectorRef } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { timer } from "rxjs";
import { Icon } from "../../decorations/icon/icon";
import { Theme } from "../../enums";
import { DateFormatter } from "../../services/date-formatter";
import { State } from "../../services/state";
import { Streak } from "../../services/streak";
import { Vr } from "../../decorations/vr/vr";
import { Configuration } from "../configuration/configuration";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, Icon, Vr, Configuration],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {

  //#region Variables
  time: string = '';  // Valor string del tiempo
  date: string = '';  // Valor string de la fecha
  showingTutorial: Signal<boolean>;

  palettes: string[] = Object.values(Theme).filter(p => typeof p === 'string'); // Lista con todas las temáticas habilitadas
  interval: any;  // Variable contenedora del intervalo empleado en el reloj

  //#endregion Variables

  /**
   * 
   * @param formatter Servicio que formatea fecha y tiempo
   * @param changeDetectorSvc Servicio que detecta los cambios y actualiza el reloj si es necesario
   * @param stateSvc Servicio contenedor del estado global de la aplicación
   * 
   * Constructor de la clase con la inyección de los servicios necesarios
   */
  constructor(private formatter: DateFormatter,
    private changeDetectorSvc: ChangeDetectorRef, private stateSvc: State, public streakSvc: Streak) {
    this.showingTutorial = this.stateSvc.tutorial;
  }

  /**
   * Método que se ejecuta al inicial la aplicación, inicia la fecha y el reloj, actualizándolos en caso necesario cada minuto
   */
  ngOnInit() {
    const now = new Date();
    const secsDelay = (60 - now.getSeconds()) * 1000;
    this.updateClock();
    this.interval = timer(secsDelay, 60000).subscribe(() => {
      this.updateClock()
    });
    this.streakSvc.updateStreak();
  }

  /**
   * Método que destruye el intervalo al cerrar la aplicación
   */
  ngOnDestroy() {
    clearInterval(this.interval);
  }

  /**
   * Método que actualiza el reloj y la fecha cada minuto si es necesario
   */
  updateClock() {
    const now = new Date();

    this.time = this.formatter.formatTime(now);
    this.date = this.formatter.formatDate(now);
    this.stateSvc.selectColor(this.stateSvc.getTheme());
    this.changeDetectorSvc.detectChanges();
  }

  getImage(): string {
    switch (this.streakSvc.currentStreak.streak) {
      case 1:
        return "/assets/jar/jar_01.png";
      case 2:
        return "/assets/jar/jar_02.png";
      case 3:
        return "/assets/jar/jar_03.png";
      case 4:
        return "/assets/jar/jar_04.png";
      case 5:
        return "/assets/jar/jar_05.png";
    }
    return "/assets/jar/jar_06.png";
  }
}
