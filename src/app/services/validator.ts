import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Validator {
  validateName(name: string): boolean {
    if (name.length > 0 && name.length < 15)
      return true;
    else
      return false;
  }
}
