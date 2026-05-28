import { Component, Input } from '@angular/core';
import { IProject } from '../models/project.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { State } from '../services/state';
import { Validator } from '../services/validator';
import { Priority, Status } from '../enums';

@Component({
  selector: 'app-project-info',
  imports: [CommonModule, FormsModule],
  templateUrl: './project-info.html',
  styleUrl: './project-info.css',
})
export class ProjectInfo {
  @Input() project!: IProject;
  onColorChange: boolean = false;
  onChangeConfig: boolean = false;
  today: string = '';

  statusList: string[] = Object.values(Status).filter(s => typeof s === 'string');
  priorityList: string[] = Object.values(Priority).filter(p => typeof p === 'string');

  constructor(private stateSvc: State, private validatorSvc: Validator) {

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

  saveConfiguration() {
    this.stateSvc.updateProject(this.project);
  }

  getToday() {
    return this.today = new Date().toISOString().split('T')[0];
  }

  setDueDate(dueDate: string) {
    this.project.dueDate = dueDate;
    this.saveConfiguration();
  }

  assignPerson(person: string) {
    if (this.validatorSvc.validateName(person)) {
      this.project.assignee = person;
      this.saveConfiguration();
    }
  }

  removeCreationDate() {
    this.project.showCreationDate = false;
  }

  removeDueDate() {
    this.project.showDueDate = false;
  }

  removeAssignee() {
    this.project.showAssignee = false;
  }

  removeStatus() {
    this.project.showStatus = false;
  }

  removePriority() {
    this.project.showPriority = false;
  }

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
