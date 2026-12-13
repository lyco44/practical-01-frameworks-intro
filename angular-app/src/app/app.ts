import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
})
export class App {
  readonly count = signal(0);

  increment(): void {
    this.count.update((value) => value + 1);
  }
}
