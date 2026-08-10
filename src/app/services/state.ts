import { Injectable, signal } from '@angular/core';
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
  private projectsObj = signal<IProject[]>([]);  // Objeto con la lista de proyectos de la aplicación
  private selectedObj = signal<IProject | null>(null); // Objeto con el proyecto seleccionado
  private themeObj = signal<Theme>(Theme.DreamyViolet);  // Objeto con el tema seleccionado
  private sessionObj = signal<PomodoroState>(PomodoroState.Study);
  private tutorialObj = signal<boolean>(true);
  private backgroundObj = signal<string>('');
  private sessionStartedObj = signal<boolean>(false);  // Variable booleana que indica si se ha iniciado la sesión de estudio


  projects = this.projectsObj.asReadonly();  // Observable de la lista de proyectos
  selected = this.selectedObj.asReadonly();  // Observable del proyecto seleccionado
  theme = this.themeObj.asReadonly();  // Observable del tema seleccionado
  session = this.sessionObj.asReadonly();  // Observable del estado actual de pomodoro
  tutorial = this.tutorialObj.asReadonly();
  background = this.backgroundObj.asReadonly();
  sessionStarted = this.sessionStartedObj.asReadonly();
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
    this.projectsObj.set(storageSvc.loadProjects());
    // this.themeObj.set(storageSvc.loadTheme());
    this.themeObj.set(this.getTheme());
    this.backgroundObj.set(this.backgroundSvc.selectBackground(this.themeObj()));
    this.colorSvc.selectColor(this.themeObj());
  }

  /**
   * Getter para el valor del proyecto seleccionado
   */
  get selectedValue(): IProject | null {
    return this.selectedObj();
  }

  showHideTutorial(value: boolean) {
    this.tutorialObj.set(value);
  }

  setSessionState(state: PomodoroState) {
    this.sessionObj.set(state);
  }

  setSessionStarted(value: boolean) {
    this.sessionStartedObj.set(value);
  }

  getSessionState(): PomodoroState {
    return this.sessionObj();
  }

  /**
   * 
   * @param theme Tema seleccionado
   * 
   * Métido para aplicar y guardar el método seleccionado
   */
  selectColor(theme: Theme) {
    this.themeObj.set(this.getTheme());
    this.colorSvc.selectColor(theme);
    this.backgroundObj.set(this.backgroundSvc.selectBackground(theme));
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
    if (this.nameValidationSvc.validateName(project.name, this.projectsObj())) {
      const now = this.formatter.formatDate(new Date);

      const updatedProjects = [...this.projectsObj(),
      {
        ...project,
        creationDate: now
      }]
      this.projectsObj.set(updatedProjects);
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

    const updatedProjects = this.projectsObj().filter(p => p.name !== project.name);
    this.projectsObj.set(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);

    if (this.projectsObj().length <= 0) {
      this.selectedObj.set(null);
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

    const updatedProjects = this.projectsObj().map(p => {
      if (p.name !== project.name) return { ...p, isSelected: false };

      const updatedProject: IProject = { ...p, isSelected: !p.isSelected };
      if (this.selectedObj()?.name === project.name) {
        this.selectedObj.set(null);
      } else
        this.selectedObj.set(updatedProject);
      return updatedProject;
    });

    this.projectsObj.set(updatedProjects);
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

    const updatedProjects = this.projectsObj().map(p => {
      if (p.name !== project.name) return p;
      return { ...p, dueDate: project.dueDate, color: project.color };
    });
    this.projectsObj.set(updatedProjects);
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
      !this.selectedObj()?.columns.some(c => c.name === columnName)
    ) {

      let updatedProject;

      const updatedProjects = this.projectsObj().map(p => {
        if (p.name !== this.selectedObj()?.name) return p;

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

      this.projectsObj.set(updatedProjects);
      this.storageSvc.saveProjects(updatedProjects);
      if (updatedProject) {
        this.selectedObj.set(updatedProject);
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
    const updatedProjects = this.projectsObj().map(p => {
      if (p.name !== this.selectedValue?.name) return p;

      const updatedProject = {
        ...p,
        columns: p.columns.filter(c => c.name !== column.name)
      };
      this.selectedObj.set(updatedProject);

      return updatedProject;
    });

    this.projectsObj.set(updatedProjects);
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

    if (!this.selectedObj()) return;

    const column = this.selectedObj()!.columns.find(c => c.name === columnName);
    if (!column) return;

    if (task.name.trim() === '' && this.selectedObj()!.columns.some(c => c.tasks.some(t => t.id === task.id))) return;

    const updatedProject: IProject = {
      ...this.selectedObj()!,
      columns: this.selectedObj()!.columns.map(c => {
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

    this.selectedObj.set(updatedProject);
    const projects = this.projectsObj() ?? [];

    const updatedProjects = projects.map(p =>
      p.name === updatedProject.name ? updatedProject : p
    );

    this.projectsObj.set(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }

  /**
   * 
   * @param task Tarea a eliminar
   * 
   * Método para eliminar la tarea dada
   */
  removeTask(task: ITask) {
    const updatedProjects = this.projectsObj().map(p => {
      if (p.name !== this.selectedValue?.name) return p;

      const updatedColumns = p.columns.map(c => {
        if (c.name !== task.columnName) return c;
        return {
          ...c,
          tasks: c.tasks.filter(t => t.id !== task.id)
        };
      });

      this.selectedObj.set({ ...p, columns: updatedColumns });
      return {
        ...p,
        columns: updatedColumns
      };
    });
    this.projectsObj.set(updatedProjects);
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
    const updatedProjects = this.projectsObj().map(p => {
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
      this.selectedObj.set(updatedProject);
      return updatedProject;
    });
    this.projectsObj.set(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }

  /**
   * 
   * @param task Tarea a actualizar
   * 
   * Método que actualiza la tarea indicada
   */
  updateTask(task: ITask) {
    const updatedProjects = this.projectsObj().map(p => {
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

      this.selectedObj.set(updateProject);
      return updateProject;
    });
    this.projectsObj.set(updatedProjects);
    this.storageSvc.saveProjects(updatedProjects);
  }
  //#endregion Tasks
}

