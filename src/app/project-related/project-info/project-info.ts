import { Component, Input } from '@angular/core';
import { IProject } from '../../models/project.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { State } from '../../services/state';
import { Validator } from '../../services/validator';
import { Priority, Status } from '../../enums';

@Component({
  selector: 'app-project-info',
  imports: [CommonModule, FormsModule],
  templateUrl: './project-info.html',
  styleUrl: './project-info.css',
})
export class ProjectInfo {
  //#region Variables
  @Input() project!: IProject;  // Variable con la información del proyecto. Es pasada desde otro componente (su project correspondiente)
  onColorChange: boolean = false; // Variable que indica si se está modificando la configuración del color del componente
  onChangeConfig: boolean = false;  // Variable que indica si se está modificando la configuración general del componente
  today: string = ''; // Variable que contiene un string con el día actual

  statusList: string[] = Object.values(Status).filter(s => typeof s === 'string');  // Variable con las posibilidades de estado del proyecto
  priorityList: string[] = Object.values(Priority).filter(p => typeof p === 'string');  // Variable con las posibles prioridades del proyecto
  //#endregion Variables

  /**
   * 
   * @param stateSvc Servicio contenedor del estado global de la aplicación
   * @param validatorSvc Servicio encargado de validar nombres con una longitud permitida de entre 0 y 25 caracteres
   * 
   * Constructor de la clase con la inyección de los servicios necesarios
   */
  constructor(private stateSvc: State, private validatorSvc: Validator) {

  }

  /**
   * Método para modificar el estado de la configuración del color del componente
   */
  onChangingColor() {
    this.onColorChange = !this.onColorChange;
    this.saveConfiguration();
  }

  /**
   * Método para modificar el estado de la configuración general del componente
   */
  changeConfiguration() {
    this.onChangeConfig = !this.onChangeConfig;
  }

  /**
   * Método para guardar la configuración
   */
  onSubmit() {
    this.changeConfiguration();
    this.saveConfiguration()
  }

  /**
   * Método para actualizar la información del proyecto en el estado global
   */
  saveConfiguration() {
    this.stateSvc.updateProject(this.project);
  }

  /**
   * 
   * @returns String con la fecha actual
   * 
   * Método que devuelve un string con la fecha actual
   */
  getToday() {
    return this.today = new Date().toISOString().split('T')[0];
  }


  /**
   * 
   * @param dueDate String con fecha de entrega
   * 
   * Método que le asigna al proyecto la fecha de entrega dada
   */

  /**
   * 
   * @param person String con nombre de la persona a asignar
   * 
   * Método que después de validar que se haya aportado un nombre correcto se lo asigna al proyecto
   */
  assignPerson(person: string) {
    if (this.validatorSvc.validateName(person)) {
      this.project.assignee = person;
      this.saveConfiguration();
    }
  }

  /**
   * Métodos para eliminar la visualización de las distitnas configuraciones
   */
  showHideCreationDate() {
    this.project.showCreationDate = !this.project.showCreationDate;
  }

  showHideDueDate() {
    this.project.showDueDate = !this.project.showDueDate;
  }

  showHideAssignee() {
    this.project.showAssignee = !this.project.showAssignee;
  }

  showHideStatus() {
    this.project.showStatus = !this.project.showStatus;
  }

  showHidePriority() {
    this.project.showPriority = !this.project.showPriority;
  }

  /**
   * Método para resetear la configuración del proyecto
   */
  onReset() {
    this.project.color = 'var(--pomodoro)';
    this.project.showCreationDate = true;
    this.project.showDueDate = true;
    this.project.dueDate = undefined;
    this.project.showAssignee = true;
    this.project.assignee = undefined
    this.project.showStatus = true;
    this.project.status = undefined;
    this.project.showPriority = true;
    this.project.priority = undefined;
    this.onSubmit();
  }
}
