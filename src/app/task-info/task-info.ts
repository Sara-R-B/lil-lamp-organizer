import { Component, Input } from '@angular/core';
import { ITask } from '../models/task.model';
import { Priority, Status } from '../enums';
import { FormsModule } from '@angular/forms';
import { Validator } from '../services/validator';
import { State } from '../services/state';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-info',
  imports: [FormsModule, CommonModule],
  templateUrl: './task-info.html',
  styleUrl: './task-info.css',
})
export class TaskInfo {
  @Input() task!: ITask;

  onChangeConfig: boolean = false;
  onColorChange: boolean = false;

  statusList: string[] = Object.values(Status).filter(s => typeof s === 'string');
  priorityList: string[] = Object.values(Priority).filter(p => typeof p === 'string');

  constructor(private validatorSvc: Validator, private stateSvc: State) {

  }

  onChangingColor() {
    this.onColorChange = !this.onColorChange;
    this.saveConfiguration();
  }

  changeConfiguration() {
    this.onChangeConfig = !this.onChangeConfig;
  }

  onSubmit() {
    this.changeConfiguration();
    this.saveConfiguration()
  }

  onReset() {
    this.task.color = 'var(--form-bg)';
    this.onSubmit();
  }

  assignPerson(person: string) {
    if (this.validatorSvc.validateName(person)) {
      this.task.assignee = person;
      this.saveConfiguration();
    }
  }

  getToday() {
    const today = new Date().toISOString().split('T')[0];
    return today;
  }

  setDueDate(dueDate: string) {
    this.task.dueDate = dueDate;
    this.saveConfiguration();
  }

  setDueTime(dueTime: string) {
    this.task.dueTime = dueTime;
    this.saveConfiguration();
  }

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

  saveConfiguration() {
    this.stateSvc.updateTask(this.task);
  }
}
