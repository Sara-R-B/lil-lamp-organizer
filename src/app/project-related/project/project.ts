import { Component, Input } from '@angular/core';
import { IProject } from '../../models/project.model';
import { State } from '../../services/state';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectInfo } from "../project-info/project-info";
import { Priority } from '../../enums';

@Component({
  selector: 'app-project',
  imports: [CommonModule, FormsModule, ProjectInfo],
  templateUrl: './project.html',
  styleUrl: './project.css',
})
export class Project {
  //#region Variables
  @Input() project!: IProject;  // Variable con la información del proyecto. Es pasada desde otro componente (su project-ui correspondiente)
  showingRemoveMenu: boolean = false;
  //#endregion Variables

  /**
   * 
   * @param stateSvc Servicio contenedor del estado global de la aplicación
   *
   * Constructor de la clase con la inyección del servicio necesario
   */
  constructor(private stateSvc: State) {
  }


  /**
   * Método que le indica al estado global de la aplicación que se quiere borrar este proyecto
   */
  removeProject() {
    console.log("Se ejecuta el de project")
    this.stateSvc.removeProject(this.project)
  }

  /**
   * Método que le indica al estado global que se quiere seleccionar este proyecto
   */
  selectProject() {
    this.stateSvc.selectProject(this.project);
  }

  getColor(): string {
    switch (this.project.priority) {
      case Priority.Critical:
        return 'black';
      case Priority.Urgent:
        return 'red';
      case Priority.High:
        return 'orange';
      case Priority.Medium:
        return 'yellow';
      case Priority.Low:
        return 'green';
    }
    return this.project.color;
  }
}
