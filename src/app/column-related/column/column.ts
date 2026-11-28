import { Component, Input } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Decoration } from "../../decorations/decoration/decoration";
import { IColumn } from "../../models/column.model";
import { ITask } from "../../models/task.model";
import { State } from "../../services/state";
import { TaskForm } from "../../task-related/task-form/task-form";
import { Task } from "../../task-related/task/task";

@Component({
  selector: 'app-column',
  imports: [Task, FormsModule, TaskForm, Decoration],
  templateUrl: './column.html',
  styleUrl: './column.css',
})

export class Column {
  //#region Variables
  @Input() column!: IColumn;  // Variable con la información de la columna. Es pasada desde otro componente (su column-ui correspondiente)
  defaultColumnName: string = 'Task Inbox'; // Variable con el nombre de la columna incluída en cada proyecto por defecto
  newTask: ITask = this.getNewTask();
  showingRemoveMenu: boolean = false;
  taskOver: boolean = false;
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
  addTask() {
    const newTask: ITask = {
      id: crypto.randomUUID(),
      name: this.newTask.name,
      columnName: this.column.name,
      isCompleted: false,
      color: 'var(--form-bg)',

      dueTime: this.newTask.dueTime,
      dueDate: this.newTask.dueDate,
      assignee: this.newTask.assignee,
      status: this.newTask.status,
      priority: this.newTask.priority,

      showCreationDate: true,
      showDueDate: true,
      showDueTime: true,
      showAssignee: true,
      showStatus: true,
      showPriority: true
    }
    this.stateSvc.addTask(this.column.name, newTask);
    this.newTask = this.getNewTask();
  }

  getNewTask(): ITask {
    return {
      id: '',
      name: '',
      columnName: '',
      isCompleted: false,
      color: '',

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
    };
  }

  /**
   * Método que borra la tarea del componente
   */
  removeColumn() {
    this.stateSvc.removeColumn(this.column);
  }
}
