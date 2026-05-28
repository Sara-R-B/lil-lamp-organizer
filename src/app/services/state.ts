import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IProject } from '../models/project.model';
import { NameValidation } from './name-validation';
import { IColumn } from '../models/column.model';
import { ITask } from '../models/task.model';
import { Storage } from './storage';
import { DateFormatter } from './date-formatter';
import { Color } from './color';
import { Priority, Status, Theme } from '../enums';

@Injectable({
  providedIn: 'root',
})
export class State {

  private projectsObj = new BehaviorSubject<IProject[]>([]);
  private selectedObj = new BehaviorSubject<IProject | null>(null);
  private themeObj = new BehaviorSubject<Theme>(Theme.DreamyViolet);

  projects$ = this.projectsObj.asObservable();
  selected$ = this.selectedObj.asObservable();
  theme$ = this.themeObj.asObservable();

  constructor(private nameValidationSvc: NameValidation,
    private storageSvc: Storage,
    private formatter: DateFormatter,
    private colorSvc: Color,
  ) {
    this.projectsObj.next(storageSvc.loadProjects());
    this.themeObj.next(storageSvc.loadTheme());
    this.colorSvc.selectColor(this.themeObj.value);
  }

  get selectedValue(): IProject | null {
    return this.selectedObj.value;
  }

  selectColor(theme: Theme) {
    this.colorSvc.selectColor(theme);
    this.storageSvc.saveTheme(theme);
  }

  //#region Projects
  initializeProjects() {
    //this.storageSvc.clearStorage();
  }

  addProject(projectName: string) {
    if (this.nameValidationSvc.validateName(projectName, this.projectsObj.value)) {
      const now = this.formatter.formatDate(new Date);

      const updatedProjects = [...this.projectsObj.value,
      {
        name: projectName,
        creationDate: now,
        dueDate: undefined,
        assignee: undefined,
        status: undefined,
        priority: undefined,
        isSelected: false,
        columns: [{ name: 'Task Inbox', tasks: [] }],
        color: 'var(--pomodoro)',
        showCreationDate: true,
        showDueDate: true,
        showAssignee: true,
        showStatus: true,
        showPriority: true
      }]
      this.projectsObj.next(updatedProjects);
      this.storageSvc.saveProjects(updatedProjects);
    }
  }

  removeProject(project: IProject) {
    project.columns.map(c => c.tasks = []);
    project.columns = [];

    const updatedProjects = this.projectsObj.value.filter(p => p.name !== project.name);
    this.projectsObj.next(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);

    if (this.projectsObj.value.length <= 0) {
      this.selectedObj.next(null);
    }
  }

  selectProject(project: IProject) {
    if (!project) return;

    const updatedProjects = this.projectsObj.value.map(p => {
      if (p.name !== project.name) return { ...p, isSelected: false };

      const updatedProject: IProject = { ...p, isSelected: !p.isSelected };
      if (this.selectedObj.value?.name === project.name) {
        this.selectedObj.next(null);
      } else
        this.selectedObj.next(updatedProject);
      return updatedProject;
    });

    this.projectsObj.next(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }

  updateProject(project: IProject) {
    if (!project) return;

    const updatedProjects = this.projectsObj.value.map(p => {
      if (p.name !== project.name) return p;
      return { ...p, dueDate: project.dueDate, color: project.color };
    });
    this.projectsObj.next(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }
  //#endregion Projects

  //#region Columns
  addColumn(columnName: string) {
    if (
      columnName.trim() !== '' &&
      !this.selectedObj.value?.columns.some(c => c.name === columnName)
    ) {

      let updatedProject;

      const updatedProjects = this.projectsObj.value.map(p => {
        if (p.name !== this.selectedObj.value?.name) return p;

        const newColumn: IColumn = {
          name: columnName,
          tasks: []
        };

        updatedProject = {
          ...p,
          columns: [...p.columns, newColumn]
        };

        return updatedProject;
      });

      this.projectsObj.next(updatedProjects);
      this.storageSvc.saveProjects(updatedProjects);
      if (updatedProject) {
        this.selectedObj.next(updatedProject);
      }
    }
  }

  removeColumn(column: IColumn) {
    column.tasks = [];
    if (!this.selectedValue?.columns) return;
    const updatedProjects = this.projectsObj.value.map(p => {
      if (p.name !== this.selectedValue?.name) return p;

      const updatedProject = {
        ...p,
        columns: p.columns.filter(c => c.name !== column.name)
      };
      this.selectedObj.next(updatedProject);

      return updatedProject;
    });

    this.projectsObj.next(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }
  //#endregion Columns

  //#region Tasks
  addTask(columnName: string, task:ITask) {

    if (!this.selectedObj.value) return;

    const column = this.selectedObj.value.columns.find(c => c.name === columnName);
    if (!column) return;

    if (task.name.trim() === '' && this.selectedObj.value.columns.some(c => c.tasks.some(t => t.name === task.name))) return;

    const updatedProject: IProject = {
      ...this.selectedObj.value,
      columns: this.selectedObj.value.columns.map(c => {
        if (c.name !== columnName) return c;

        return {
          ...c,
          tasks: [
            ...c.tasks,
            {
              ...task,
              columnName:columnName
            }
          ]
        };
      })
    };


    this.selectedObj.next(updatedProject);
    const projects = this.projectsObj.value ?? [];

    const updatedProjects = projects.map(p =>
      p.name === updatedProject.name ? updatedProject : p
    );

    this.projectsObj.next(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }

  removeTask(task: ITask) {
    const updatedProjects = this.projectsObj.value.map(p => {
      if (p.name !== this.selectedValue?.name) return p;

      const updatedColumns = p.columns.map(c => {
        if (c.name !== task.columnName) return c;
        return {
          ...c,
          tasks: c.tasks.filter(t => t.id !== task.id)
        };
      });

      this.selectedObj.next({ ...p, columns: updatedColumns });
      return {
        ...p,
        columns: updatedColumns
      };
    });
    this.projectsObj.next(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }

  moveTask(task: ITask, toColumnName: string) {
    console.log("Antes de mover la tarea: " + task.columnName);
    this.removeTask(task);

    this.addTask(toColumnName, task);
    console.log("Después de mover la tarea: " + task.columnName);

  }

  completeTask(task: ITask) {
    const updatedProjects = this.projectsObj.value.map(p => {
      if (p.name !== this.selectedValue?.name) return p;

      const updatedColumns = p.columns.map(c => {
        if (c.name !== task.columnName) return c;

        return {
          ...c,
          tasks: c.tasks.map(t => {
            if (t.id !== task.id) return t;
            return {
              ...t,
              isCompleted: task.isCompleted
            };
          })
        };
      });

      const updatedProject = {
        ...p,
        columns: updatedColumns
      };
      this.selectedObj.next(updatedProject);
      return updatedProject;
    });
    this.projectsObj.next(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }

  updateTask(task: ITask) {
    const updatedProjects = this.projectsObj.value.map(p => {
      if (p.name !== this.selectedValue?.name) return p;

      const updatedColumn = this.selectedValue.columns.map(c => {
        if (c.name !== task.columnName) return c;
        return {
          ...c,
          tasks: c.tasks.map(t => {
            if (t.id !== task.id) return t;
            return task;
          })
        }
      });
      const updateProject: IProject = {
        ...p,
        columns: updatedColumn
      }

      this.selectedObj.next(updateProject);
      return updateProject;
    });
    this.projectsObj.next(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }
}
//#endregion Tasks

