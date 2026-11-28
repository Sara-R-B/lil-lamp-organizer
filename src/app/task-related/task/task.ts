import { Component, Input } from '@angular/core';
import { ITask } from '../../models/task.model';
import { State } from '../../services/state';
import { TaskInfo } from '../task-info/task-info';
import { CommonModule } from '@angular/common';
import { Priority } from '../../enums';

@Component({
  selector: 'app-task',
  imports: [TaskInfo, CommonModule],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  //#region Variables
  @Input() task!: ITask;  // Variable con la información de la tarea. Es pasada desde otro componente (su columna correspondiente)
  isDragging: boolean = false;  // Variable que indica si se está arrastrando o no el componente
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
   * Método para indicarle al servicio del estado de la app que se quiere quitar una tarea
   */
  removeTask() {
    this.stateSvc.removeTask(this.task);
  }

  /**
   * Método que modifica el estado de la tarea a completado.
   * Le indica al servicio del estado de la app que se quiere marcar como completada
   */
  onCompleted() {
    this.task.isCompleted = !this.task.isCompleted;
    this.stateSvc.completeTask(this.task);
  }

  /**
   * 
   * @param $event Evento de arrastrar
   * 
   * Método que se ejecuta cuando se deja de arrastrar el componente
   */
  dragEndHandler() {
    this.isDragging = false;
  }

  /**
   * 
   * @param $event Evento de arrastrar
   * 
   * Método que se ejecuta cuando se empieza a arrastrar el componente.
   * Guarda en el evento el contenido del componente en un JSON
   */
  dragStartHandler($event: DragEvent) {
    this.isDragging = true;
    $event.dataTransfer?.setData(
      'task',
      JSON.stringify({
        task: this.task,
        origin: this.task.columnName
      })
    );
    $event.dataTransfer!.effectAllowed = 'move';
  }

  getColor(): string {
    switch (this.task.priority) {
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
    return this.task.color;
  }

  hideTaskInfo(){
    return this.task.isCompleted && !this.task.dueDate && !this.task.dueTime && !this.task.status;
  }
}