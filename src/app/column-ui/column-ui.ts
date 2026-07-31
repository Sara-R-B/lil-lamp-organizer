import { Component, Input } from '@angular/core';
import { IColumn } from '../models/column.model';
import { State } from '../services/state';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Column } from "../column/column";
import { Observable } from 'rxjs';
import { IProject } from '../models/project.model';

@Component({
  selector: 'app-column-ui',
  imports: [CommonModule, FormsModule, Column],
  templateUrl: './column-ui.html',
  styleUrl: './column-ui.css',
})

export class ColumnUi {
  //#region Variables
  selectedProject$?: Observable<IProject | null>; // Variable readonly con el proyecto seleccionado actual
  animating: boolean = false;
  //#endregion Variables

  /**
    * 
    * @param stateSvc Servicio contenedor del estado global de la aplicación
    *
    * Constructor de la clase con la inyección del servicio necesario
    */
  constructor(private stateSvc: State) {
    this.selectedProject$ = this.stateSvc.selected$;
  }

  /**
   * 
   * @param columnName Nombre de la nueva columna a añadir
   * 
   * Método que le indica al estado global que se quiere añadir una nueva columna
   */
  addColumn(columnName: string) {
    this.stateSvc.addColumn(columnName);
  }
}
