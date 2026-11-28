import { Component, Signal } from '@angular/core';
import { IProject } from '../../models/project.model';
import { Observable } from 'rxjs';
import { State } from '../../services/state';
import { CommonModule } from '@angular/common';
import { Project } from "../project/project";
import { FormsModule } from '@angular/forms';
import { ProjectForm } from '../project-form/project-form';


@Component({
  selector: 'app-project-ui',
  standalone: true,
  imports: [CommonModule, FormsModule, Project, ProjectForm],
  templateUrl: './project-ui.html',
  styleUrl: './project-ui.css',
})
export class ProjectUi {
  //#region Variables
  projects: Signal<IProject[]>;  // Variable readonly de la lista de proyectos que tiene la aplicación
  selectedProject?: Signal<IProject | null>; // Variable readonly del proyecto seleccionado. Puede no haber un proyecto seleccionado
  //#endregion Variables

  /**
   * 
   * @param stateSvc Servicio contenedor del estado global de la aplicación
   * 
   * Constructor de la clase con la inyección del servicio necesario.
   * Inicialización de las variables
   */
  constructor(private stateSvc: State) {
    this.projects = this.stateSvc.projects;
    this.selectedProject = this.stateSvc.selected;
  }

  /**
   * 
   * @param project Nombre del proyecto que se quiere borrar
   * 
   * Método para borrar un proyecto de la aplicación
   */
  // removeProject(project: IProject) {
  //   this.stateSvc.removeProject(project);
  // }
}
