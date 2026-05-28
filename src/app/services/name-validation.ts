import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NameValidation {
  validateName(name: string, collecion: any[]): boolean {

    if (name.trim() !== '' && !collecion.some(i => i.name.toLocaleLowerCase() === name.toLocaleLowerCase())) return true;
    return false;
  }
}
