import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IProject } from '../models/project.model';
import { NameValidation } from './name-validation';
import { IColumn } from '../models/column.model';
import { ITask } from '../models/task.model';
import { Storage } from './storage';
import { DateFormatter } from './date-formatter';
import { Color } from './color';
import { PomodoroState, Theme } from '../enums';
import { Background } from './background';

@Injectable({
  providedIn: 'root',
})

/**
 * Servicio de estado global de la aplicación
 */
export class State {

  //#region Variables
  private projectsObj = new BehaviorSubject<IProject[]>([]);  // Objeto con la lista de proyectos de la aplicación
  private selectedObj = new BehaviorSubject<IProject | null>(null); // Objeto con el proyecto seleccionado
  private themeObj = new BehaviorSubject<Theme>(Theme.DreamyViolet);  // Objeto con el tema seleccionado
  private sessionObj = new BehaviorSubject<PomodoroState>(PomodoroState.Study);
  private tutorialObj = new BehaviorSubject<boolean>(true);
  private backgroundObj = new BehaviorSubject<string>('');
  private sessionStartedObj = new BehaviorSubject<boolean>(false);  // Variable booleana que indica si se ha iniciado la sesión de estudio


  projects$ = this.projectsObj.asObservable();  // Observable de la lista de proyectos
  selected$ = this.selectedObj.asObservable();  // Observable del proyecto seleccionado
  theme$ = this.themeObj.asObservable();  // Observable del tema seleccionado
  session$ = this.sessionObj.asObservable();  // Observable del estado actual de pomodoro
  tutorial$ = this.tutorialObj.asObservable();
  background$ = this.backgroundObj.asObservable();
  sessionStarted$ = this.sessionStartedObj.asObservable();
  //#endregion Variables

  /**
   * 
   * @param nameValidationSvc Servicio de validación de nombres
   * @param storageSvc Servicio de almacenamiento
   * @param formatter Servicio de formateo
   * @param colorSvc Servicio de selección de color
   * 
   * Constructor de la clase con la inyección de los servicios necesarios.
   * Carga de la información almacenada en local y aplicación del tema
   */
  constructor(private nameValidationSvc: NameValidation,
    private storageSvc: Storage,
    private formatter: DateFormatter,
    private colorSvc: Color,
    private backgroundSvc: Background
  ) {
    this.projectsObj.next(storageSvc.loadProjects());
    // this.themeObj.next(storageSvc.loadTheme());
    this.themeObj.next(this.getTheme());
    this.backgroundObj.next(this.backgroundSvc.selectBackground(this.themeObj.value));
    this.colorSvc.selectColor(this.themeObj.value);
  }

  /**
   * Getter para el valor del proyecto seleccionado
   */
  get selectedValue(): IProject | null {
    return this.selectedObj.value;
  }

  showHideTutorial(value: boolean) {
    this.tutorialObj.next(value);
  }

  setSessionState(state: PomodoroState) {
    this.sessionObj.next(state);
  }

  setSessionStarted(value: boolean) {
    this.sessionStartedObj.next(value);
  }

  getSessionState(): PomodoroState {
    return this.sessionObj.value;
  }

  /**
   * 
   * @param theme Tema seleccionado
   * 
   * Métido para aplicar y guardar el método seleccionado
   */
  selectColor(theme: Theme) {
    this.themeObj.next(this.getTheme());
    this.colorSvc.selectColor(theme);
    this.backgroundObj.next(this.backgroundSvc.selectBackground(theme));
    this.storageSvc.saveTheme(theme);
  }

  getTheme(): Theme {
    const hour = new Date().getHours();
    if (hour >= 22 || hour < 6) {
      return Theme.Night;
    }
    if (hour >= 6 && hour < 9) {
      return Theme.Dawn;
    }
    if (hour >= 9 && hour < 18) {
      return Theme.Day;
    }
    if (hour >= 18 && hour < 22) {
      return Theme.Sunset;
    }
    return Theme.DreamyViolet;
  }

  //#region Projects
  /**
   * 
   * @param projectName Nombre del proyecto a añadir
   * 
   * Método para añadir un proyecto a la lista de proyectos
   */
  addProject(project: IProject) {
    if (this.nameValidationSvc.validateName(project.name, this.projectsObj.value)) {
      const now = this.formatter.formatDate(new Date);

      const updatedProjects = [...this.projectsObj.value,
      {
        ...project,
        creationDate: now
      }]
      this.projectsObj.next(updatedProjects);
      this.storageSvc.saveProjects(updatedProjects);
    }
  }

  /**
   * 
   * @param project Proyecto a eliminar
   * 
   * Método para eliminar el proyecto indicado de la lista de proyectos
   */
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

  /**
   * 
   * @param project Proyecto seleccionado
   * 
   * Método para seleccionar el proyecto dado
   */
  selectProject(project: IProject): void {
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

  /**
   * 
   * @param project Proyecto a actualizar
   * 
   * Método que actualiza el proyecto dado y el almacenamiento local
   */
  updateProject(project: IProject): void {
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
  /**
   * 
   * @param columnName Nombre de la columna a añadir
   * 
   * Método para añadir una nueva columna al proyecto seleccionado
   */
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

  /**
   * 
   * @param column Columna a eliminar
   *
   * Método para eliminar la columna indicada del proyecto seleccionado
   */
  removeColumn(column: IColumn): void {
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
  /**
   * 
   * @param columnName nombre de la columna en la que se quiere añadir la tarea
   * @param task tarea
   * 
   * Método para añadir la tarea dada eb la columna indicada
   */
  addTask(columnName: string, task: ITask): void {

    if (!this.selectedObj.value) return;

    const column = this.selectedObj.value.columns.find(c => c.name === columnName);
    if (!column) return;

    if (task.name.trim() === '' && this.selectedObj.value.columns.some(c => c.tasks.some(t => t.id === task.id))) return;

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
              columnName: columnName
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

  /**
   * 
   * @param task Tarea a eliminar
   * 
   * Método para eliminar la tarea dada
   */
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

  /**
   * 
   * @param task Tarea a mover
   * @param toColumnName Nombre de la nueva columna
   * 
   * Método que elimina la tarea de su columna original y la añade a la nueva columna indicada
   */
  moveTask(task: ITask, toColumnName: string) {
    this.removeTask(task);
    this.addTask(toColumnName, task);
  }

  /**
   * 
   * @param task Tarea a marcar como completada
   * 
   * Método que modifica la tarea dada para que se marque como completada
   */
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

  /**
   * 
   * @param task Tarea a actualizar
   * 
   * Método que actualiza la tarea indicada
   */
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
  //#endregion Tasks
}

