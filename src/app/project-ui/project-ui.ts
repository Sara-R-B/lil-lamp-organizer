import { Component } from '@angular/core';
import { IProject } from '../models/project.model';
import { Observable } from 'rxjs';
import { State } from '../services/state';
import { CommonModule } from '@angular/common';
import { Project } from "../project/project";
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-project-ui',
  standalone: true,
  imports: [CommonModule, FormsModule, Project],
  templateUrl: './project-ui.html',
  styleUrl: './project-ui.css',
})
export class ProjectUi {
  projects$: Observable<IProject[]>;
  selectedProject$?: Observable<IProject | null>;

  constructor(private stateSvc: State) {
    this.projects$ = this.stateSvc.projects$;
    this.selectedProject$ = this.stateSvc.selected$;
  }

  addProject(projectName: string) {
    console.log("Adding project: "+projectName);
    this.stateSvc.addProject(projectName);
  }

  removeProject(project: IProject) {
    this.stateSvc.removeProject(project);
  }
}
