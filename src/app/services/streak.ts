import { Injectable } from '@angular/core';
import { Storage } from './storage';
import { StreakInfo } from '../models/streak.model';

@Injectable({
  providedIn: 'root',
})
export class Streak {

  currentStreak: StreakInfo;

  constructor(private storageSvc: Storage) {
    this.currentStreak = this.storageSvc.loadStreak();
  }

  updateStreak() {
    const today: Date = new Date();
    const last: Date = this.currentStreak.lastUse;

    const nextToLast = new Date(last);
    nextToLast.setDate(nextToLast.getDate() + 1);

    today.setHours(0, 0, 0, 0);
    last.setHours(0, 0, 0, 0);
    nextToLast.setHours(0, 0, 0, 0);

    if (today.getTime() === nextToLast.getTime()) {
      this.currentStreak.streak++;
    } else if (today.getTime() === last.getTime()) {
    } else if (this.currentStreak.streak === 7) {
      this.currentStreak.streak = 0;
    }
    else {
      this.currentStreak.streak = 1;
    }

    this.currentStreak.lastUse = today;
    this.storageSvc.saveStreak(this.currentStreak);
  }
}
