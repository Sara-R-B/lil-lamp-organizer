import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

/**
 * Servicio de validación de nombre
 */
export class NameValidation {
  /**
   * 
   * @param name Nombre a añadir
   * @param collecion Colección a recorrer
   * @returns Si se puede o no añadir el nombre
   * 
   * Método que se asegura de que el nombre sea válido y de que no esté presente en la colección
   */
  validateName(name: string, collecion: any[]): boolean {

    if (name.trim() !== '' && !collecion.some(i => i.name.toLocaleLowerCase() === name.toLocaleLowerCase())) return true;
    return false;
  }
}
