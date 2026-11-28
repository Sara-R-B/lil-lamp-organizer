import { Component, Signal } from '@angular/core';
import { State } from '../../services/state';
import { IInstruction } from '../../models/instruction.model';

@Component({
  selector: 'app-welcome',
  imports: [],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
  showingTutorial: Signal<boolean>;
  index: number = 0;

  instructions: IInstruction[] = [
    {
      target: 'Introduction',
      instruction: 'Welcome to Lil Lamp Study Helper! Where I, your personal desk lamp, am here to help you stop procrastinating and start working.',
      images: ['LilLamp_Beauty.png']
    },
    {
      target: 'Pomodoro',
      instruction: "Here you can configure the study or work session. Decide how many Pomodoro iterations you want to do and the duration of each type of session, then press play for the timer to start counting.\nOnce the session has started, you won't be able to change it. If you need to pause it or want to start over just press de pause button or the stop button.",
      images: ['Pomodoro_1.png', 'Pomodoro_2.png']
    },
    {
      target: 'Project creation',
      instruction: 'With this form, you can create new projects. You only need to add a name for it to be valid, however, you can also include additional information. It is possible to change the extra infromation once the project has been created.',
      images: ['Project_Form.png']
    },
    {
      target: 'Projects',
      instruction: 'Here you can view and modify all the details about your project. You can delete it completely.',
      images: ['Projects.png']
    },
    {
      target: 'Column panel',
      instruction: 'Once you select a project, its column panel will appear. Here, you can organize your tasks into different columns. You can easily add new ones using this form, it only requires a name.',
      images: ['Column_Panel.png']
    },
    {
      target: 'Column creation',
      instruction: "Once you have selected a project, you can add new columns by entering a name in this form and pressing the add button.",
      images: ['Column_Creation.png']
    },
    {
      target: 'Columns',
      instruction: 'Columns are just containers to organize your tasks. They only have a name, a button to remove them, and a display of the tasks assigned to them. If you remove a column that contains any tasks, all the tasks will also be removed.',
      images: ['Columns.png']
    },
    {
      target: 'Task inbox column',
      instruction: "When you select a project, you may notice that there is a column you didn't include. This column is included by default in every project.\nHere you can add new tasks just like you added a project, but with this form instead.",
      images: ['Task_Inbox.png']
    },

    {
      target: 'Tasks',
      instruction: 'Here you can view and modify all the details about your task. You can easily move it to a new column by dragging it across the screen. You can also remove it completely.',
      images: ['Tasks.png']
    },
    {
      target: "That's all for now, it's time to get to work!",
      instruction: '',
      images: ['LilLamp_Beauty.png']
    }
  ]

  constructor(private stateSvc: State) {
    this.showingTutorial = this.stateSvc.tutorial;
  }

  closeTutorial() {
    this.stateSvc.showHideTutorial(false);
  }

  changeIndex(i: number) {
    i % this.instructions.length > 0 ? this.index = i % this.instructions.length : this.index = 0;
  }

  getTarget(): string {
    return this.instructions[this.index].target;
  }
  getInstruction(): string {
    return this.instructions[this.index].instruction;
  }

  getImages(): string[] {
    return this.instructions[this.index]?.images ?? [];
  }
}
