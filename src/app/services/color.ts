import { Injectable } from '@angular/core';
import { Theme } from '../enums';

@Injectable({
  providedIn: 'root',
})
export class Color {

  selectColor(theme: Theme) {
    switch (theme) {
      case Theme.DreamyViolet:
        this.setColorPalette('#b1b0ee', '#9f99f6', '#311403', '#4b30c2', '#3117a4',
          'wheat', '#6e53e2', 'white', '#cdcdf7', '#e8e8ff');
        break;
      case Theme.Aquatic:
        this.setColorPalette('#afeee8', '#63d4c9', '#083d38', '#2289a0', '#0b566f',
          'wheat', 'hsl(180, 62%, 43%)', 'white', 'hsl(174, 72%, 89%)', 'hsl(174, 100%, 95%)');
        break;
      case Theme.Fall:
        this.setColorPalette('hsl(36, 62%, 15%)', 'hsl(24, 76%, 32%)', 'hsl(39, 65%, 62%)', 'hsl(117, 41%, 19%)',
          'hsl(112, 74%, 10%)', 'rgb(216, 131, 56)', 'hsl(0, 43%, 22%)', 'hsl(53, 73%, 29%)', 'hsl(128, 82%, 9%)', 'hsl(42, 84%, 65%)');
        break;
      case Theme.DarkPurple:
        this.setColorPalette('hsl(244, 81%, 32%)', 'hsl(244, 54%, 48%)', 'hsl(54, 42%, 81%)', 'hsl(250, 39%, 52%)',
          'hsl(250, 45%, 39%)', '#dfb38d', 'hsl(276, 56%, 30%)', 'hsl(275, 56%, 66%)', 'hsl(253, 86%, 57%)', 'hsl(257, 73%, 38%)');
        break;
      case Theme.BlackWhite:
        this.setColorPalette('hsl(0, 0%, 11%)', 'hsl(0, 0%, 21%)', 'hsl(0, 0%, 87%)', 'hsl(0, 0%, 33%)', 'hsl(0, 0%, 17%)',
          '#dcdcdc', 'hsl(0, 0%, 45%)', 'hsl(0, 0%, 8%)', 'hsl(0, 0%, 43%)', 'hsl(0, 0%, 62%)');
        break;

      case Theme.DarkTechno:
        this.setColorPalette('hsl(207, 93%, 16%)', 'hsl(207, 96%, 11%)', '#dedede', '#00111f', '#032d4f',
          '#e0deac', '#348fda', '#011f37', '#000000', '#348fda');
        break;
      case Theme.Bloody:
        this.setColorPalette('hsl(0, 0%, 11%)', 'hsl(0, 71%, 23%)', 'hsl(0, 0%, 87%)', 'hsl(0, 94%, 13%)', 'hsl(0, 73%, 10%)',
          '#e7d8c2', 'hsl(0, 100%, 44%)', 'hsl(0, 0%, 23%)', 'hsl(0, 35%, 51%)', 'hsl(0, 0%, 44%)');
        break;
      default:
        this.setColorPalette('#b1b0ee', '#9f99f6', '#311403', '#4b30c2', '#3117a4',
          'wheat', '#6e53e2', 'white', '#cdcdf7', '#e8e8ff');
        break;
    }
  }

  setColorPalette(primary: string, pomodoro: string, text: string, dark: string, darker: string, title: string,
    bttnAction: string, inputBG: string, formBG: string, light: string) {
    document.documentElement.style.setProperty('--primary', primary);
    document.documentElement.style.setProperty('--pomodoro', pomodoro);
    document.documentElement.style.setProperty('--text', text);
    document.documentElement.style.setProperty('--dark', dark);
    document.documentElement.style.setProperty('--darker', darker);
    document.documentElement.style.setProperty('--title', title);
    document.documentElement.style.setProperty('--bttn-action', bttnAction);
    document.documentElement.style.setProperty('--input-bg', inputBG);
    document.documentElement.style.setProperty('--form-bg', formBG);
    document.documentElement.style.setProperty('--light', light);
  }
}

