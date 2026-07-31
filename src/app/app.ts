import { Component } from '@angular/core';
import { Header } from './header/header';
import { AsyncPipe, CommonModule } from '@angular/common';
import { State } from './services/state';
import { IProject } from './models/project.model';
import { Observable } from 'rxjs';
import { ColumnUi } from "./column-ui/column-ui";
import { FormsModule } from '@angular/forms';
import { Pomodoro } from './pomodoro/pomodoro';
import { ProjectUi } from "./project-ui/project-ui";
import { Welcome } from "./welcome/welcome";
import { PomodoroState, Theme } from './enums';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Header, Pomodoro, ColumnUi, FormsModule, ProjectUi, Welcome, AsyncPipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  projects$: Observable<IProject[]>;  //Variable readonly de la lista de proyectos
  selectedProject$?: Observable<IProject | null>; //Variable readonly del proyecto seleccionado, puede no haber un proyecto seleccionado en el momento
  showingTutorial$: Observable<boolean>;
  background$: Observable<string>;
  session$: Observable<PomodoroState>;
  PomodoroState = PomodoroState;

  constructor(private stateSvc: State) {
    // Asiganción del valor de las variables desde el estado central de la aplicación
    this.projects$ = this.stateSvc.projects$;
    this.selectedProject$ = this.stateSvc.selected$;
    this.showingTutorial$ = this.stateSvc.tutorial$;
    this.background$ = this.stateSvc.background$;
    this.session$ = this.stateSvc.session$;
  }
}