export type OrderStatus = 'Paid' | 'Pending' | 'Refunded';

export type Order = {
  id: string;
  customer: string;
  email: string;
  date: string;
  total: number;
  status: OrderStatus;
};

export const ORDERS: readonly Order[] = [
  { id: 'A-1042', customer: 'Lucía Fernández', email: 'lucia.fernandez@example.com', date: '2026-12-18', total: 129.9, status: 'Paid' },
  { id: 'A-1043', customer: 'James Whitaker-Montgomery', email: 'james.whitaker-montgomery@longcompanyname.example.com', date: '2026-12-18', total: 54, status: 'Pending' },
  { id: 'A-1044', customer: 'Sofía Ruiz', email: 'sofia@example.com', date: '2026-12-19', total: 312.5, status: 'Paid' },
  { id: 'A-1045', customer: 'Mateo Gómez', email: 'mateo.gomez@example.com', date: '2026-12-20', total: 18.75, status: 'Refunded' },
  { id: 'A-1046', customer: 'Emma Schultz', email: 'emma.schultz@example.com', date: '2026-12-21', total: 76.2, status: 'Pending' },
];

export const COLUMNS = ['Order', 'Customer', 'Email', 'Date', 'Total', 'Status'] as const;

export const filterOrders = (orders: readonly Order[], query: string): Order[] => {
  const needle = query.trim().toLowerCase();
  if (!needle) return [...orders];
  return orders.filter((order) =>
    [order.id, order.customer, order.email, order.status].some((value) => value.toLowerCase().includes(needle)),
  );
};
