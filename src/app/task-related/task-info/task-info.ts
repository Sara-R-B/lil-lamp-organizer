import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Status, Priority } from "../../enums";
import { ITask } from "../../models/task.model";
import { State } from "../../services/state";
import { Validator } from "../../services/validator";


@Component({
  selector: 'app-task-info',
  imports: [FormsModule, CommonModule],
  templateUrl: './task-info.html',
  styleUrl: './task-info.css',
})
export class TaskInfo {
  @Input() task!: ITask; // Variable con la información de la tarea. Es pasada desde otro componente (la propia tarea)

  onChangeConfig: boolean = false;  // Variable que indica si se está en modo configuración o no
  onColorChange: boolean = false; // Variable que indica si se está modo cambio de color o no

  statusList: string[] = Object.values(Status).filter(s => typeof s === 'string');  // Lista con los posibles valores del estado de la tarea
  priorityList: string[] = Object.values(Priority).filter(p => typeof p === 'string');  // Lista con los posibles valores de la prioridad de la tarea

  /**
   * 
   * @param validatorSvc Servicio que asegura que el nombre de la persona asignada tenga un tamaño mayor a 0 y restringe su longitud a 25 caracteres
   * @param stateSvc Servicio contenedor del estado global de la aplicación
   *
   * Constructor de la clase con la inyección de los servicios necesarios
   */
  constructor(private validatorSvc: Validator, private stateSvc: State) {

  }

  /**
   * Método que modifica el estado de la variavle onColorChange y guarda la configuración
   */
  onChangingColor() {
    this.onColorChange = !this.onColorChange;
    this.saveConfiguration();
  }

  /**
   * Método que modifica el estado de la tarea (en configuración o no)
   */
  changeConfiguration() {
    this.onChangeConfig = !this.onChangeConfig;
  }


  /**
   * Método que modifica y guarda la configuración
   */
  onSubmit() {
    this.changeConfiguration();
    this.saveConfiguration()
  }

  /**
   * Método para reiniciar el color del componente
   */
  onReset() {
    this.task.color = 'var(--form-bg)';
    this.onSubmit();
  }

  /**
   * 
   * @param person Nombre de la persona a asignar
   * 
   * Método que se asegura de que el nombre sea válido y lo asigna a la tarea
   */
  assignPerson(person: string) {
    if (this.validatorSvc.validateName(person)) {
      this.task.assignee = person;
      this.saveConfiguration();
    }
  }

  /**
   * 
   * @returns String con la fecha del día actual
   * 
   * Método para conseguir la fehca del día actual
   */
  getToday(): string {
    const today = new Date().toISOString().split('T')[0];
    return today;
  }

  /**
   * 
   * @param dueDate Fecha de entrega de la tarea
   * 
   * Método para asignarle a la tarea una fecha de entrega
   */
  setDueDate(dueDate: string) {
    this.task.dueDate = dueDate;
    this.saveConfiguration();
  }

  /**
   * 
   * @param dueTime Hora de la entrega de la tarea
   * 
   * Método para asignarle a la tarea una hora de entrega
   */
  setDueTime(dueTime: string) {
    this.task.dueTime = dueTime;
    this.saveConfiguration();
  }

  /**
   * Métodos para mostrar o no la información optativa de la tarea
   */
  showHideDueDate() {
    this.task.showDueDate = !this.task.showDueDate;
  }

  showHideDueTime() {
    this.task.showDueTime = !this.task.showDueTime;
  }

  showHideAssignee() {
    this.task.showAssignee = !this.task.showAssignee;
  }

  showHideStatus() {
    this.task.showStatus = !this.task.showStatus;
  }

  showHidePriority() {
    this.task.showPriority = !this.task.showPriority;
  }

  /**
   * Método que actualiza el estado global de la tarea
   */
  saveConfiguration() {
    this.stateSvc.updateTask(this.task);
  }
}
