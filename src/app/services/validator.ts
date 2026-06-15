import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

/**
 * Servicio de validación
 */
export class Validator {

  /**
   * 
   * @param name string a validad
   * @returns Si el nombre es o no es válido
   * 
   * Método que dado un string valida que sea válido en función de unas reglas internas
   */
  validateName(name: string): boolean {
    if (name.length > 0 && name.length < 15)
      return true;
    else
      return false;
  }
}
