import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

/**
 * Servicio de formateo de fecha y hora
 */
export class DateFormatter {

  /**
   * 
   * @param date Fecha a formatear
   * @returns Fecha formateada
   * 
   * Método que formatea una fecha al formato correcto
   */
  formatDate(date: Date) {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(date);
  }

  /**
   * 
   * @param date Hora a formatear
   * @returns Hora formateada
   * 
   * Método que formatea una hora al formato correcto
   */
  formatTime(date: Date) {
    return new Intl.DateTimeFormat('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  }
}
