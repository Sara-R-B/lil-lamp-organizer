import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { DateFormatter } from '../services/date-formatter';
import { Observable, timer } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { State } from '../services/state';
import { Theme } from '../enums';
import { Icon } from "../icon/icon";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule, Icon],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {

  time: string = '';
  date: string = '';
  showingColorOptions: boolean = false;
  showingSettings: boolean = false;
  theme$: Observable<Theme>;

  palettes: string[] = Object.values(Theme).filter(p => typeof p === 'string');

  interval: any;
  constructor(private formatter: DateFormatter,
    private changeDetectorSvc: ChangeDetectorRef, private stateSvc: State) {
    this.theme$ = this.stateSvc.theme$;
  }

  ngOnInit() {
    const now = new Date();
    const secsDelay = (60 - now.getSeconds()) * 1000;
    this.updateClock();
    this.interval = timer(secsDelay, 60000).subscribe(() => {
      this.updateClock()
    })
  }

  ngOnDestroy() {
    clearInterval(this.interval);
  }

  updateClock() {
    const now = new Date();

    this.time = this.formatter.formatTime(now);
    this.date = this.formatter.formatDate(now);
    this.changeDetectorSvc.detectChanges();
  }

  setColorPalette(colorPalette: string) {
    const theme = colorPalette as Theme;
    if (theme)
      this.stateSvc.selectColor(theme);
    else {
      this.stateSvc.selectColor(Theme.DreamyViolet);
    }
    this.onShowingColorOptions();
  }

  onShowingColorOptions() {
    this.showingColorOptions = !this.showingColorOptions;
  }

  onShowingSettings() {
    this.showingSettings = !this.showingSettings;
  }
}
