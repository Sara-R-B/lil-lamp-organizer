import { Component, Input } from '@angular/core';
import { ITask } from '../models/task.model';
import { Priority, Status } from '../enums';
import { FormsModule } from '@angular/forms';
import { Validator } from '../services/validator';

@Component({
  selector: 'app-task-info',
  imports: [FormsModule],
  templateUrl: './task-info.html',
  styleUrl: './task-info.css',
})
export class TaskInfo {
  @Input() task!: ITask;

  onChangeConfig: boolean = false;

  statusList: string[] = Object.values(Status).filter(s => typeof s === 'string');
  priorityList: string[] = Object.values(Priority).filter(p => typeof p === 'string');

  constructor(private validatorSvc: Validator) {

  }

  assignPerson(person: string) {
    if (this.validatorSvc.validateName(person)) {
      this.task.assignee = person;
      // this.saveConfiguration();
    }
  }

  getToday() {
    const today = new Date().toISOString().split('T')[0];
    return today;
  }

  setDueDate(dueDate: string) {
    this.task.dueDate = dueDate;
    //this.saveConfiguration();
  }

  removeDueDate() {
    this.task.showDueDate = false;
  }

  removeAssignee() {
    this.task.showAssignee = false;
  }

  removeStatus() {
    this.task.showStatus = false;
  }

  removePriority() {
    this.task.showPriority = false;
  }
}
