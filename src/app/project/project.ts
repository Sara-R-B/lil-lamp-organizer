import { Component, Input } from '@angular/core';
import { IProject } from '../models/project.model';
import { IColumn } from '../models/column.model';
import { State } from '../services/state';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectInfo } from "../project-info/project-info";

@Component({
  selector: 'app-project',
  imports: [CommonModule, FormsModule, ProjectInfo],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  @Input() project!: IProject;
  @Input() columns!: IColumn[];


  constructor(private stateSvc: State) {
  }

  removeProject() {
    this.stateSvc.removeProject(this.project)
  }

  selectProject() {
    this.stateSvc.selectProject(this.project);
  } 
}
