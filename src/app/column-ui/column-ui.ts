import { Component, Input, OnInit, signal, Signal } from '@angular/core';
import { State } from '../services/state';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Column } from "../column/column";
import { IProject } from '../models/project.model';
import { ComicBalloon } from '../comic-balloon/comic-balloon';

@Component({
  selector: 'app-column-ui',
  imports: [CommonModule, FormsModule, Column, ComicBalloon],
  templateUrl: './column-ui.html',
  styleUrl: './column-ui.css',
})

export class ColumnUi/* implements OnInit*/ {


  //#region Variables
  selectedProject: Signal<IProject | null>; // Variable readonly con el proyecto seleccionado actual
  talking: boolean = false;
  animations = [
    '/assets/animations/legs/leg_atlas.png',
    '/assets/animations/legs/eyes_atlas.png',
  ]
  iterations = signal(1);
  selected = signal(this.animations[0]);

  phrase: string = "I'm keeping an eye on you";
  phrases = [
    "You've got this!",
    "One step at a time",
    "Keep going, you're doing great",
    "Every little step counts",
    "Take it at your own pace",
    "Resting is part of the process",
    "I'm keeping an eye on you"
  ];

  //#endregion Variables

  // ngOnInit(): void {
  //   this.playAnimation();
  // }

  /**
    * 
    * @param stateSvc Servicio contenedor del estado global de la aplicación
    *
    * Constructor de la clase con la inyección del servicio necesario
    */
  constructor(private stateSvc: State) {
    this.selectedProject = this.stateSvc.selected;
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

  // playAnimation() {
  //   this.selected.set(this.animations[Math.floor(Math.random() * this.animations.length)]);

  //   if (this.selected() === this.animations[1]) {
  //     this.iterations.set(Math.floor(Math.random() * 2) + 1);
  //   } else {
  //     this.iterations.set(Math.floor(Math.random() * 10) + 1);
  //   }
  //   console.log('iterations' + this.iterations() + ' selected' + this.selected());
  //   requestAnimationFrame(()=>{
  //     this.animating.set(true);
  //   });

  // }

  onAnimationEnd(event: AnimationEvent) {

    if (event.animationName.endsWith('talk')) {
      this.talking = false;
    }
  }

  getRandomPhrase(): string {
    return this.phrases[Math.floor(Math.random() * this.phrases.length)];
  }

  talk() {
    if (!this.talking) {
      this.talking = true;
      let newPhrase: string;
      do {
        newPhrase = this.getRandomPhrase();
      } while (newPhrase === this.phrase)
      this.phrase = newPhrase;
    }
  }
}
