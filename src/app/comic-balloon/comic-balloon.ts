import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-comic-balloon',
  imports: [],
  templateUrl: './comic-balloon.html',
  styleUrl: './comic-balloon.css',
})
export class ComicBalloon {
  @Input() phrase!:string
}
