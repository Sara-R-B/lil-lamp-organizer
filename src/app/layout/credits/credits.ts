import { Component, EventEmitter, output, Output } from '@angular/core';

@Component({
  selector: 'app-credits',
  imports: [],
  templateUrl: './credits.html',
  styleUrl: './credits.css',
})
export class Credits {
  @Output() event = new EventEmitter<boolean>();

  closeCredits = output<void>();

}
