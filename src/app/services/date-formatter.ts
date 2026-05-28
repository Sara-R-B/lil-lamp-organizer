import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DateFormatter {

  formatDate(date: Date) {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(date);
  }

  formatTime(date: Date) {
    return new Intl.DateTimeFormat('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  }
}
