import { Component, Input } from '@angular/core';
import { ITask } from '../models/task.model';
import { State } from '../services/state';
import { TaskInfo } from '../task-info/task-info';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task',
  imports: [TaskInfo, CommonModule],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input() task!: ITask;
  isDragging: boolean = false;
  constructor(private stateSvc: State) {
  }

  removeTask() {
    this.stateSvc.removeTask(this.task);
  }
  onCompleted() {
    this.task.isCompleted = !this.task.isCompleted;
    this.stateSvc.completeTask(this.task);
  }

  dragEndHandler($event: DragEvent) {
    this.isDragging = false;
    console.log("DragEnd");

  }



  dragStartHandler($event: DragEvent) {
    console.log("DragStart");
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

}