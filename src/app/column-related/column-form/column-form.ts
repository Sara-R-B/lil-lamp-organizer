import { Component, inject } from '@angular/core';
import { State } from '../../services/state';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-column-form',
  imports: [FormsModule],
  templateUrl: './column-form.html',
  styleUrl: './column-form.css',
  standalone: true
})
export class ColumnForm {
  stateSvc = inject(State);
  tempName: string = '';

  /**
 * 
 * @param columnName Nombre de la nueva columna a añadir
 * 
 * Método que le indica al estado global que se quiere añadir una nueva columna
 */
  addColumn() {
    this.stateSvc.addColumn(this.tempName);
    this.tempName = '';
  }
}
