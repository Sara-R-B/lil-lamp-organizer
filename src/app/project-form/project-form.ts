import { Component } from '@angular/core';
import { State } from '../services/state';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Priority, Status } from '../enums';
import { IProject } from '../models/project.model';

@Component({
  selector: 'app-project-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './project-form.html',
  styleUrl: './project-form.css',
})
export class ProjectForm {

  statusList: string[] = Object.values(Status).filter(s => typeof s === 'string');  // Lista con los posibles valores del estado de la tarea
  priorityList: string[] = Object.values(Priority).filter(p => typeof p === 'string');  // Lista con los posibles valores de la prioridad de la tarea

  newProject: IProject = this.getNewProject();
  showingForm: boolean = true;

  constructor(private stateSvc: State) {

  }

  /**
   * 
   * @param projectName Nombre del proyecto a añadir
   * 
   * Método para añadir un proyecto a la aplicación
   */
  addProject() {
    const exit = this.stateSvc.addProject(this.newProject);
    this.newProject = this.getNewProject();
  }

  getNewProject(): IProject {
    return {
      name: '',
      creationDate: '',
      dueDate: undefined,
      assignee: undefined,
      status: undefined,
      priority: undefined,
      isSelected: false,
      columns: [{ name: 'Task Inbox', tasks: [] }],
      color: 'var(--pomodoro)',
      showCreationDate: true,
      showDueDate: true,
      showAssignee: true,
      showStatus: true,
      showPriority: true
    };
  }
}
