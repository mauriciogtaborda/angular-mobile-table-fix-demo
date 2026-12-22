import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { OrdersAfter } from './orders/orders-after';
import { OrdersBefore } from './orders/orders-before';

type Version = 'before' | 'after';

@Component({
  selector: 'app-root',
  imports: [OrdersBefore, OrdersAfter],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <main class="page">
      <p class="tag">Portfolio demo · not a client project</p>
      <h1>Making an Angular orders table work on phones</h1>
      <p class="lead">The same screen before and after the fix. Open it on your phone, or narrow the window.</p>
      <div class="tabs" role="tablist">
        @for (option of versions; track option) {
          <button role="tab" [attr.aria-selected]="version() === option" (click)="version.set(option)">
            {{ option === 'before' ? 'Before' : 'After' }}
          </button>
        }
      </div>
      <section class="card">
        @if (version() === 'before') { <app-orders-before /> } @else { <app-orders-after /> }
      </section>
    </main>
  `,
})
export class App {
  protected readonly versions: readonly Version[] = ['before', 'after'];
  protected readonly version = signal<Version>('after');
}
