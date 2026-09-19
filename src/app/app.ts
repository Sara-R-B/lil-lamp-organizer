import { Component, HostListener, Signal } from '@angular/core';
import { Header } from './header/header';
import { CommonModule } from '@angular/common';
import { State } from './services/state';
import { IProject } from './models/project.model';
import { ColumnUi } from "./column-ui/column-ui";
import { FormsModule } from '@angular/forms';
import { Pomodoro } from './pomodoro/pomodoro';
import { ProjectUi } from "./project-ui/project-ui";
import { Welcome } from "./welcome/welcome";
import { PomodoroState } from './enums';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Header, Pomodoro, ColumnUi, FormsModule, ProjectUi, Welcome],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  projects: Signal<IProject[]>;  //Variable readonly de la lista de proyectos
  selectedProject: Signal<IProject | null>; //Variable readonly del proyecto seleccionado, puede no haber un proyecto seleccionado en el momento
  showingTutorial: Signal<boolean>;
  background: Signal<string>;
  session: Signal<PomodoroState>;
  PomodoroState = PomodoroState;

  constructor(private stateSvc: State) {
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
      this.uiSound.play();
    }

  }
}