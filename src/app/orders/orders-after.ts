import { CurrencyPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { COLUMNS, filterOrders, ORDERS } from './orders';

@Component({
  selector: 'app-orders-after',
  imports: [CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="toolbar">
      <label class="search">
        <span class="visually-hidden">Search orders</span>
        <input
          type="search"
          placeholder="Search orders"
          [value]="query()"
          (input)="query.set($any($event.target).value)"
        />
      </label>
      <div class="actions">
        <button class="action">Export CSV</button>
        <button class="action primary">New order</button>
      </div>
    </div>

    <table>
      <thead>
        <tr>@for (column of columns; track column) { <th scope="col">{{ column }}</th> }</tr>
      </thead>
      <tbody>
        @for (order of orders(); track order.id) {
          <tr>
            <td [attr.data-label]="columns[0]" class="nowrap">{{ order.id }}</td>
            <td [attr.data-label]="columns[1]">{{ order.customer }}</td>
            <td [attr.data-label]="columns[2]" class="email">{{ order.email }}</td>
            <td [attr.data-label]="columns[3]" class="nowrap">{{ order.date }}</td>
            <td [attr.data-label]="columns[4]" class="nowrap">{{ order.total | currency: 'USD' }}</td>
            <td [attr.data-label]="columns[5]">
              <div class="status-cell">
                <span class="status" [attr.data-status]="order.status">{{ order.status }}</span>
                <button class="more" [attr.aria-label]="'More actions for order ' + order.id">⋯</button>
              </div>
            </td>
          </tr>
        } @empty {
          <tr><td class="empty" [attr.colspan]="columns.length">No orders match “{{ query() }}”.</td></tr>
        }
      </tbody>
    </table>
  `,
  styles: `
    :host { display: block; }
    .toolbar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
    .search { flex: 1 1 220px; min-width: 0; }
    input { width: 100%; font-size: 16px; padding: 10px 12px; min-height: 44px; border: 1px solid #d1d5db; border-radius: 8px; }
    .actions { display: flex; gap: 8px; }
    .action { min-height: 44px; padding: 0 14px; border: 1px solid #d1d5db; border-radius: 8px; background: white; font: inherit; white-space: nowrap; }
    .primary { background: #2563eb; border-color: #2563eb; color: white; }

    table { width: 100%; border-collapse: collapse; font-size: 14px; }
    th, td { text-align: left; padding: 10px; border-bottom: 1px solid #e5e7eb; vertical-align: middle; }
    .nowrap { white-space: nowrap; }
    .email { overflow-wrap: anywhere; }
    .status-cell { display: flex; align-items: center; justify-content: space-between; gap: 4px; }
    .status { display: inline-block; padding: 2px 8px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #e5e7eb; }
    .status[data-status='Paid'] { background: #dcfce7; color: #166534; }
    .status[data-status='Pending'] { background: #fef3c7; color: #92400e; }
    .more { min-width: 44px; min-height: 44px; margin: -8px -8px -8px 0; border: 0; background: none; font-size: 18px; cursor: pointer; }
    .empty { text-align: center; color: #6b7280; padding: 24px; }

    /* Under 640px each row becomes a card, with its column name next to the value. */
    @media (max-width: 640px) {
      .actions { width: 100%; }
      .action { flex: 1; }
      thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
      tr { display: block; border: 1px solid #e5e7eb; border-radius: 10px; margin-bottom: 10px; padding: 4px 12px; }
      td { display: grid; grid-template-columns: 76px minmax(0, 1fr); gap: 8px; align-items: center; border: 0; padding: 6px 0; }
      td::before { content: attr(data-label); font-weight: 600; color: #6b7280; font-size: 12px; }
      .empty { display: block; }
      .empty::before { content: none; }
    }
  `,
})
export class OrdersAfter {
  protected readonly columns = COLUMNS;
  protected readonly query = signal('');
  protected readonly orders = computed(() => filterOrders(ORDERS, this.query()));
}
