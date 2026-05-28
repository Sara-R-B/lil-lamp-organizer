import { Injectable } from '@angular/core';
import { IProject } from '../models/project.model';
import { Theme } from '../enums';

@Injectable({
  providedIn: 'root',
})
export class Storage {
  private key: string = 'projects';
  private currentTheme: string = 'theme';

  clearStorage() {
    localStorage.clear();
  }

  saveProjects(projects: IProject[]) {
    const cleanProjects = projects.map(({ isSelected, ...p }) => p);
    localStorage.setItem(this.key, JSON.stringify(cleanProjects));
  }

  loadProjects(): IProject[] {
    const rawData = localStorage.getItem(this.key);
    const projects: IProject[] = rawData ? JSON.parse(rawData) : [];
    return projects.map(p => ({
      ...p,
      isSelected: false
    }));
  }

  saveTheme(theme: Theme) {
    localStorage.setItem(this.currentTheme, JSON.stringify(theme));
  }

  loadTheme(): Theme {
    const rawData = localStorage.getItem(this.currentTheme);
    const theme: Theme = rawData ? JSON.parse(rawData) : Theme.DreamyViolet;
    return theme;
  }
}
