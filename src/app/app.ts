import { Component } from '@angular/core';
import { Header } from './header/header';
import { CommonModule } from '@angular/common';
import { State } from './services/state';
import { IProject } from './models/project.model';
import { Observable } from 'rxjs';
import { ColumnUi } from "./column-ui/column-ui";
import { FormsModule } from '@angular/forms';
import { Pomodoro } from './pomodoro/pomodoro';
import { ProjectUi } from "./project-ui/project-ui";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, Header, Pomodoro, ColumnUi, FormsModule, ProjectUi],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {

  projects$: Observable<IProject[]>;  //Variable readonly de la lista de proyectos
  selectedProject$?: Observable<IProject | null>; //Variable readonly del proyecto seleccionado, puede no haber un proyecto seleccionado en el momento

  constructor(private stateSvc: State) {
    // Asiganción del valor de las variables desde el estado central de la aplicación
    this.projects$ = this.stateSvc.projects$;
    this.selectedProject$ = this.stateSvc.selected$;
  }
}