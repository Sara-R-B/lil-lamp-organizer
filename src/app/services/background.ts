import { Injectable } from '@angular/core';
import { Theme } from '../enums';

@Injectable({
  providedIn: 'root',
})
export class Background {
  selectBackground(theme: Theme): string {
    switch (theme) {
      case Theme.Day:
        return 'assets/backgrounds/Day_Placeholder.png';

      case Theme.Dawn:
        return 'assets/backgrounds/Dawn_Placeholder.png';
      case Theme.Night:
        return 'assets/backgrounds/Night_Placeholder.png';
      case Theme.Sunset:
        return 'assets/backgrounds/Sunset_Placeholder.png';

      default:
        return '';
    }
  }

  setBackground(image: string) {
    console.log(`${image}`);
    document.body.style.backgroundImage = `url('${image}')`;
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = '50% 20dvh';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundSize = 'auto 82dvh';
  }
}
