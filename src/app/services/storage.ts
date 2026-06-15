import { Injectable } from '@angular/core';
import { IProject } from '../models/project.model';
import { Theme } from '../enums';

@Injectable({
  providedIn: 'root',
})

/**
 * Servicio de almacenamiento local
 */
export class Storage {
  //#region Variables
  private key: string = 'projects'; // Variable que guarda la llave de los proyectos
  private currentTheme: string = 'theme'; // Variable que guarda la llave del tema actual
  //#endregion Variables

  /**
   * Método para borrar todo el contenido del almacenamiento local
   */
  clearStorage() {
    localStorage.clear();
  }

  /**
   * 
   * @param projects Lista de proyectos a guardar
   * 
   * Método que guarda en el almacenamiento local la lista de proyectos de la aplicación
   */
  saveProjects(projects: IProject[]) {
    const cleanProjects = projects.map(({ isSelected, ...p }) => p);
    localStorage.setItem(this.key, JSON.stringify(cleanProjects));
  }

  /**
   * 
   * @returns La lista de proyectos que estaba almacenada localmente
   * 
   * Método para cargar los proyectos del almacenamiento local
   */
  loadProjects(): IProject[] {
    const rawData = localStorage.getItem(this.key);
    const projects: IProject[] = rawData ? JSON.parse(rawData) : [];
    return projects.map(p => ({
      ...p,
      isSelected: false
    }));
  }

  /**
   * 
   * @param theme Tema actual
   * 
   * Método para almacenar el tema actual de la aplicación
   */
  saveTheme(theme: Theme) {
    localStorage.setItem(this.currentTheme, JSON.stringify(theme));
  }

  /**
   * 
   * @returns Tema de la aplicación
   * 
   * Método que carga el tema guardado localmente
   */
  loadTheme(): Theme {
    const rawData = localStorage.getItem(this.currentTheme);
    const theme: Theme = rawData ? JSON.parse(rawData) : Theme.DreamyViolet;
    return theme;
  }
}
