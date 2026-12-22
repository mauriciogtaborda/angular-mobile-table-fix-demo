// The "before" version, kept on purpose. Each bug is fixed in orders-after.ts
// and explained in the README.
import { CurrencyPipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { COLUMNS, filterOrders, ORDERS } from './orders';

@Component({
  selector: 'app-orders-before',
  imports: [CurrencyPipe],
  template: `
    <div class="toolbar">
      <!-- Bug 4: 13px input font makes iOS Safari zoom the whole page on focus. -->
      <input placeholder="Search orders" [value]="query()" (input)="query.set($any($event.target).value)" />
      <button class="action">Export CSV</button>
      <button class="action">New order</button>
    </div>
    <!-- Bug 1: a fixed 900px table makes the whole page scroll sideways on phones. -->
    <table>
      <thead>
        <tr>@for (column of columns; track column) { <th>{{ column }}</th> }</tr>
      </thead>
      <tbody>
        @for (order of orders(); track order.id) {
          <tr>
            <td>{{ order.id }}</td>
            <td>{{ order.customer }}</td>
            <!-- Bug 3: long emails never wrap. -->
            <td class="nowrap">{{ order.email }}</td>
            <td>{{ order.date }}</td>
            <td>{{ order.total | currency: 'USD' }}</td>
            <td>
              {{ order.status }}
              <!-- Bug 5: 20px tap target. -->
              <button class="tiny" aria-label="More">⋯</button>
            </td>
          </tr>
        }
      </tbody>
    </table>
  `,
  styles: `
    /* Bug 2: toolbar items can't shrink or wrap, so the buttons get pushed off screen. */
    .toolbar { display: flex; gap: 8px; margin-bottom: 12px; width: 640px; }
    input { font-size: 13px; padding: 6px; width: 360px; }
    .action { padding: 6px 12px; white-space: nowrap; }
    table { width: 900px; border-collapse: collapse; font-size: 14px; }
    th, td { text-align: left; padding: 10px; border-bottom: 1px solid #e5e7eb; }
    .nowrap { white-space: nowrap; }
    .tiny { width: 20px; height: 20px; padding: 0; font-size: 12px; }
  `,
})
export class OrdersBefore {
  protected readonly columns = COLUMNS;
  protected readonly query = signal('');
  protected readonly orders = computed(() => filterOrders(ORDERS, this.query()));
}
