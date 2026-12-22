import { TestBed } from '@angular/core/testing';
import { COLUMNS, filterOrders, ORDERS } from './orders';
import { OrdersAfter } from './orders-after';

const render = async () => {
  const fixture = TestBed.createComponent(OrdersAfter);
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement as HTMLElement };
};

const search = async (element: HTMLElement, fixture: Awaited<ReturnType<typeof render>>['fixture'], text: string) => {
  const input = element.querySelector('input') as HTMLInputElement;
  input.value = text;
  input.dispatchEvent(new Event('input'));
  await fixture.whenStable();
};

describe('filterOrders', () => {
  it('returns every order for an empty or blank query', () => {
    expect(filterOrders(ORDERS, '   ')).toHaveLength(ORDERS.length);
  });

  it('matches id, customer, email or status, ignoring case', () => {
    expect(filterOrders(ORDERS, 'a-1044').map((o) => o.id)).toEqual(['A-1044']);
    expect(filterOrders(ORDERS, 'REFUNDED').map((o) => o.id)).toEqual(['A-1045']);
    expect(filterOrders(ORDERS, 'longcompanyname').map((o) => o.id)).toEqual(['A-1043']);
  });
});

describe('OrdersAfter', () => {
  it('labels every cell with its column, so rows can become cards on phones', async () => {
    const { element } = await render();
    const rows = element.querySelectorAll('tbody tr');
    expect(rows).toHaveLength(ORDERS.length);
    rows.forEach((row) => {
      const labels = [...row.querySelectorAll('td')].map((cell) => cell.getAttribute('data-label'));
      expect(labels).toEqual([...COLUMNS]);
    });
  });

  it('gives the search box an accessible name', async () => {
    const { element } = await render();
    const label = element.querySelector('label');
    expect(label?.textContent).toContain('Search orders');
    expect(label?.querySelector('input')).not.toBeNull();
  });

  it('names each row action after its order', async () => {
    const { element } = await render();
    expect(element.querySelector('.more')?.getAttribute('aria-label')).toBe('More actions for order A-1042');
  });

  it('filters as you type and shows an empty state', async () => {
    const { fixture, element } = await render();
    await search(element, fixture, 'pending');
    expect(element.querySelectorAll('tbody tr')).toHaveLength(2);
    await search(element, fixture, 'zzz');
    expect(element.querySelector('.empty')?.textContent).toContain('No orders match');
  });
});
