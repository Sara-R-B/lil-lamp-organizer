import { CommonModule } from "@angular/common";
import { Component, Signal, HostListener, inject } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ColumnUi } from "./column-related/column-ui/column-ui";
import { PomodoroState } from "./enums";
import { Pomodoro } from "./layout/pomodoro/pomodoro";
import { Welcome } from "./layout/welcome/welcome";
import { IProject } from "./models/project.model";
import { ProjectUi } from "./project-related/project-ui/project-ui";
import { State } from "./services/state";
import { Header } from "./layout/header/header";
import { Vr } from "./decorations/vr/vr";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Header, Pomodoro, ColumnUi, FormsModule, ProjectUi, Welcome, Vr],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  stateSvc = inject(State);

  projects: Signal<IProject[]>;  //Variable readonly de la lista de proyectos
  selectedProject: Signal<IProject | null>; //Variable readonly del proyecto seleccionado, puede no haber un proyecto seleccionado en el momento
  showingTutorial: Signal<boolean>;
  background: Signal<string>;
  session: Signal<PomodoroState>;
  PomodoroState = PomodoroState;

  constructor() {
    // Asiganción del valor de las variables desde el estado central de la aplicación
    this.projects = this.stateSvc.projects;
    this.selectedProject = this.stateSvc.selected;
    this.showingTutorial = this.stateSvc.tutorial;
    this.background = this.stateSvc.background;
    this.session = this.stateSvc.session;
  }

  private uiSound = new Audio('sounds/ui/ButtonUISound.mp3');

  @HostListener('document:click', ['$event']) // Decorador de Angular para escuchar todos los eventos del tipo indicado
  onClick(event: MouseEvent) {
    const tarjet = event.target as HTMLElement;

    if (tarjet.closest('button, [role="button"], select, input, .pet')) {
      this.uiSound.currentTime = 0;
      this.uiSound.volume = 0.1;
      this.uiSound.play();
    }
  }
}