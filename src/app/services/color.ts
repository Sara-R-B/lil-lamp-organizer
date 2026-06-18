import { Injectable } from '@angular/core';
import { Theme } from '../enums';

@Injectable({
  providedIn: 'root',
})

/**
 * Servicio de gestión de tema
 */
export class Color {
  /**
   * 
   * @param theme Tema que se quiere aplicar
   * 
   * Método que selecciona los colores de la aplicación dependiendo del tema
   */
  selectColor(theme: Theme) {
    switch (theme) {
      case Theme.DreamyViolet:
        this.setColorPalette('#b1b0ee', '#9f99f6', '#310303', '#4b30c2', '#3117a4',
          'wheat', '#6e53e2', 'white', '#cdcdf7', '#e8e8ff');
        break;
      case Theme.Aquatic:
        this.setColorPalette('#afeee8', '#63d4c9', '#083d38', '#2289a0', '#0b566f',
          'wheat', 'hsl(180, 62%, 43%)', 'white', 'hsl(174, 72%, 89%)', 'hsl(174, 100%, 95%)');
        break;
      case Theme.Fall:
        this.setColorPalette(
          '#282f20',  // Primario
          '#5e2f1b',  // Secundario
          '#e3d2aa',  // Texto general
          '#271006',  // Terciario
          '#170d09',  // Terciario oscuro
          '#d0a070',  // Texto título
          '#170d09',  // Scción bttn y texto input
          '#b0a384',  // Fondo input
          '#7c6403',  // Fondos varios
          '#8e864b ' // Seleccion proy
        )
        break;
      case Theme.DarkPurple:
        this.setColorPalette('hsl(244, 81%, 32%)', 'hsl(244, 54%, 48%)', 'hsl(54, 42%, 81%)', 'hsl(250, 39%, 52%)',
          'hsl(250, 45%, 39%)', '#dfb38d', 'hsl(276, 56%, 30%)', 'hsl(275, 56%, 66%)', 'hsl(253, 86%, 57%)', 'hsl(257, 73%, 38%)');
        break;
      case Theme.BlackWhite:
        this.setColorPalette(
          '#211e25',
          '#40445a',
          'hsl(0, 0%, 87%)',
          '#6e6b7a',
          '#46404d',
          '#d6d0cc',
          '#898fb2',
          'hsl(0, 0%, 8%)',
          '#593e3a',
          '#745752');
        break;

      case Theme.DarkTechno:
        this.setColorPalette(
          'hsl(207, 93%, 16%)',
          'hsl(207, 96%, 11%)',
          '#dedede',
          '#00111f',
          '#032d4f',
          '#e0deac',
          '#001423',
          '#5d88aa',
          '#000000',
          '#348fda');
        break;
      case Theme.Bloody:
        this.setColorPalette(
          'rgb(22,15,12)',
          '#301415',
          '#c4c1b8',
          '#551f22',
          'hsl(0, 73%, 10%)',
          '#e7d8c2',
          'rgb(83, 60, 33)',
          'hsl(0, 10%, 63%)',
          'hsl(0, 10%, 38%)',
          'hsl(0, 10%, 63%)');
        break;
      case Theme.Royal:
        this.setColorPalette(
          '#280641',
          '#140d23',
          '#eebc30',
          '#1a012c',
          '#0a0011',
          '#cfc2e7',
          '#402841',
          'hsl(280, 24%, 70%)',
          '#301939',
          '#584511');
        break;
      case Theme.NightSky:
        this.setColorPalette(
          '#00031c',
          '#051845',
          '#e8d1b6',
          '#15305f',
          '#0a0011',
          '#cfc2e7',
          '#244f80',
          '#9ecee0',
          '#254fb1',
          '#08318f');
        break;
      case Theme.Sunset:
        this.setColorPalette(
          '#907eb8',  // Primario//
          '#68548d',  // Secundario//
          '#13053b',  // Texto general
          '#330c60',  // Terciario//
          '#13053b',  // Terciario oscuro//
          '#fdc5b5',  // Texto título//
          '#13053b',  // Scción bttn y texto input//
          '#e9dfab',  // Fondo input
          '#b89ab9',  // Fondos varios//
          '#d59f93'); // Seleccion proy
        break;
      case Theme.Night:
        this.setColorPalette(
          '#080813',  // Primario //
          '#2d2d4d',  // Secundario //
          '#dfcfa3',
          '#43437a',
          '#4f4f9d',
          '#cfffff',
          '#4f4f9d',//no hace nada
          '#b3b3b3',
          '#4f4f9d',
          '#181631');
        break;
      case Theme.Dawn:
        this.setColorPalette(
     '#9f9fce',  // Primario
          '#76789d',  // Secundario
          '#fee8cd',  // Texto general
          '#30405c',  // Terciario
          '#171a36',  // Terciario oscuro
          '#e0ae8f',  // Texto título
          '#171a36',  // Scción bttn y texto input
          '#e69f83',  // Fondo input
          '#d1949d',  // Fondos varios
          '#af5e53'); // Seleccion proy
        break;



      case Theme.Day:
        this.setColorPalette(
          '#d2e5db',  // Primario
          '#a0c8ce',  // Secundario
          '#311e11',  // Texto general
          '#338fba',  // Terciario
          '#024683',  // Terciario oscuro //
          '#e3eaed',  // Texto título
          '#024683',  // Scción bttn y texto input //
          '#afe1eb',  // Fondo input
          '#f5ecc1',  // Fondos varios
          '#e5cd8e'); // Seleccion proy
        break;

      default:
        this.setColorPalette('#b1b0ee', '#9f99f6', '#311403', '#4b30c2', '#3117a4',
          'wheat', '#6e53e2', 'white', '#cdcdf7', '#e8e8ff');
        break;
    }
  }

  /**
   * 
   * @param primary 
   * @param pomodoro 
   * @param text 
   * @param dark 
   * @param darker 
   * @param title 
   * @param inputBG 
   * @param formBG 
   * @param light 
   * 
   * Método que le aplica los colores del tema seleccionado a la aplicación
   */
  setColorPalette(primary: string, pomodoro: string, text: string, dark: string, darker: string, title: string,
    bttnAction: string, inputBG: string, formBG: string, light: string) {
    document.documentElement.style.setProperty('--primary', primary);
    document.documentElement.style.setProperty('--pomodoro', pomodoro);
    document.documentElement.style.setProperty('--text', text);
    document.documentElement.style.setProperty('--dark', dark);
    document.documentElement.style.setProperty('--darker', darker);
    document.documentElement.style.setProperty('--title', title);
    document.documentElement.style.setProperty('--input-bg', inputBG);
    document.documentElement.style.setProperty('--form-bg', formBG);
    document.documentElement.style.setProperty('--light', light);
  }
}

