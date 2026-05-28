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
  projects$: Observable<IProject[]>;
  selectedProject$?: Observable<IProject | null>;

  constructor(private stateSvc: State) {
    this.projects$ = this.stateSvc.projects$;
    this.selectedProject$ = this.stateSvc.selected$;
  }
}