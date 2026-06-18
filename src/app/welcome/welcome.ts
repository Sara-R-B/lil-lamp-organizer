import { Component, Input } from '@angular/core';
import { Observable } from 'rxjs';
import { State } from '../services/state';
import { IInstruction } from '../models/instruction.model';

@Component({
  selector: 'app-welcome',
  imports: [],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
  showingTutorial$: Observable<boolean>;
  index: number = 0;

  instructions: IInstruction[] = [
    {
      target: 'Introduction',
      instruction: 'Welcome to Lil Lamp Study Helper! Where I, your personal desk lamp, am here to help you stop procrastinating and start working.',
      image: ''
    },
    {
      target: 'Pomodoro',
      instruction: "Here you can configure the study or work session. Decide how many Pomodoro iterations you want to do and the duration of each type of session, then press play for the timer to start counting.\nOnce the session has started, you won't be able to change it. If you need to pause it or want to start over just press de pause button or the stop button.",
      image: ''
    },
    {
      target: 'Project creation',
      instruction: 'With this form, you can create new projects. You only need to add a name for it to be valid, however, you can also include additional information. It is possible to change the extra infromation once the project has been created.',
      image: ''
    },
    {
      target: 'Column panel',
      instruction: 'Once you select a project, its column panel will appear. Here, you can organize your tasks into different columns. You can easily add new ones using this form, it only requires a name.',
      image: ''
    }
  ]

  constructor(private stateSvc: State) {
    this.showingTutorial$ = stateSvc.tutorial$;
  }

  closeTutorial() {
    this.stateSvc.showHideTutorial(false);
  }

  changeIndex(i: number) {
    i % this.instructions.length > 0 ? this.index = i % this.instructions.length : this.index = 0;
  }

  getTarget(): string {
    console.log("Index " + this.index);
    return this.instructions[this.index % this.instructions.length].target;
  }
  getInstruction(): string {
    return this.instructions[this.index % this.instructions.length].instruction;
  }
}
