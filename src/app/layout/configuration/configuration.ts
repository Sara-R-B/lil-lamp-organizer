import { Component, inject, signal } from '@angular/core';
import { State } from '../../services/state';
import { Theme } from '../../enums';
import { Credits } from '../credits/credits';

@Component({
  selector: 'app-configuration',
  imports: [Credits],
  templateUrl: './configuration.html',
  styleUrl: './configuration.css',
})
export class Configuration {
  stateSvc = inject(State);

  showingCredits: boolean = false;
  showingSettings: boolean = false; // Variable que indica si se muestra o no el panel de configuración
  showingColorOptions: boolean = false; // Variable que indica si se muestra o no el seleccionador de tema


  openTutorial() {
    this.stateSvc.showHideTutorial(true);
    this.showingSettings = false;
  }

  openCredits() {
    this.showingCredits = true;
    this.showingSettings = false;
  }

  /**
   * 
   * @param colorPalette Variable del color seleccionado
   * 
   * Método que le indica al servicio que hay que cambiar el tema de la aplicación
   */
  setColorPalette(colorPalette: string) {
    const theme = colorPalette as Theme;
    if (theme)
      this.stateSvc.selectColor(theme);
    else {
      this.stateSvc.selectColor(Theme.Day);
    }
    this.showingColorOptions = !this.showingColorOptions;
  }

}
