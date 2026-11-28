import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Status, Priority } from "../../enums";
import { ITask } from "../../models/task.model";
import { State } from "../../services/state";


@Component({
  selector: 'app-task-form',
  imports: [FormsModule, CommonModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css',
  standalone: true
})
export class TaskForm {
  statusList: string[] = Object.values(Status).filter(s => typeof s === 'string');  // Lista con los posibles valores del estado de la tarea
  priorityList: string[] = Object.values(Priority).filter(p => typeof p === 'string');  // Lista con los posibles valores de la prioridad de la tarea

  newTask: ITask = this.getNewTask();
  defaultColumnName: string = 'Task Inbox'; // Variable con el nombre de la columna incluída en cada proyecto por defecto

  showingForm: boolean = false;

  constructor(private stateSvc: State) {

  }

  getNewTask(): ITask {
    return {
      id: crypto.randomUUID(),
      name: '',
      columnName: this.defaultColumnName,
      isCompleted: false,
      color: 'var(--form-bg)',

      dueTime: undefined,
      dueDate: undefined,
      assignee: undefined,
      status: undefined,
      priority: undefined,

      showCreationDate: true,
      showDueDate: false,
      showDueTime: false,
      showAssignee: false,
      showStatus: false,
      showPriority: false
    };
  }

  addTask() {
    this.changeWhatsShown();
    this.stateSvc.addTask(this.defaultColumnName, this.newTask);
    this.newTask = this.getNewTask();
  }

  changeWhatsShown() {
    if(this.newTask.dueTime) this.newTask.showDueTime = true;
    if(this.newTask.dueDate) this.newTask.showDueDate = true;
    if(this.newTask.assignee) this.newTask.showAssignee = true;
    if(this.newTask.status) this.newTask.showStatus = true;
    if(this.newTask.priority) this.newTask.showPriority = true;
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
}


