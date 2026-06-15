import { Component, Input } from '@angular/core';
import { State } from '../services/state';
import { IColumn } from '../models/column.model';
import { Task } from "../task/task";
import { FormsModule } from '@angular/forms';
import { ITask } from '../models/task.model';

@Component({
  selector: 'app-column',
  imports: [Task, FormsModule],
  templateUrl: './column.html',
  styleUrl: './column.css',
})

export class Column {
  //#region Variables
  @Input() column!: IColumn;  // Variable con la información de la columna. Es pasada desde otro componente (su column-ui correspondiente)
  defaultColumnName: string = 'Task Inbox'; // Variable con el nombre de la columna incluída en cada proyecto por defecto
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
   * 
   * @param $event Evento con la información de la tarea arrastrada a este componente
   * 
   * Método que recopila la información de la tarea que llega con el evento y la mueve a este componente
   */
  dropHandler($event: DragEvent): void {
    $event?.preventDefault();
    const data = $event.dataTransfer?.getData('task');
    if (!data) return;

    const task = JSON.parse(data).task;
    this.stateSvc.moveTask(task, this.column.name);
  }

  /**
   * 
   * @param $event Evento de arrastrar por encima de este componente
   * 
   * Método que evita que se ejecute el comportamiento por defecto de este evento
   */
  dragOverHandler($event: DragEvent) {
    $event.preventDefault();
  }

  /**
   * 
   * @param taskName Nombre de la nueva tarea
   * 
   * Método que incluye una nueva tarea en el componente
   */
  addTask(taskName: string) {
    const newTask: ITask = {
      id: crypto.randomUUID(),
      name: taskName,
      columnName: this.column.name,
      isCompleted: false,
      color: 'var(--form-bg)',

      dueTime: undefined,
      dueDate: undefined,
      assignee: undefined,
      status: undefined,
      priority: undefined,

      showCreationDate: true,
      showDueDate: true,
      showDueTime: true,
      showAssignee: true,
      showStatus: true,
      showPriority: true
    }
    this.stateSvc.addTask(this.column.name, newTask);
  }

  /**
   * Método que borra la tarea del componente
   */
  removeColumn() {
    this.stateSvc.removeColumn(this.column);
  }
}
