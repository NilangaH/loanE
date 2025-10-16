import type { Loan } from './definitions';

const today = new Date();
const substractDays = (date: Date, days: number) => {
  const newDate = new Date(date);
  newDate.setDate(date.getDate() - days);
  return newDate;
};

export const loans: Loan[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    phone: '1234567890',
    amount: 500,
    createdAt: substractDays(today, 5).toISOString(),
    status: 'active',
    settledAt: null,
  },
  {
    id: '2',
    name: 'Bob Williams',
    phone: '2345678901',
    otherName: 'Bobby',
    amount: 1200,
    createdAt: substractDays(today, 45).toISOString(),
    status: 'overdue',
    settledAt: null,
  },
  {
    id: '3',
    name: 'Charlie Brown',
    phone: '3456789012',
    amount: 350.5,
    createdAt: substractDays(today, 10).toISOString(),
    status: 'settled',
    settledAt: substractDays(today, 2).toISOString(),
  },
  {
    id: '4',
    name: 'Diana Prince',
    phone: '4567890123',
    amount: 2500,
    createdAt: substractDays(today, 60).toISOString(),
    status: 'overdue',
    settledAt: null,
  },
  {
    id: '5',
    name: 'Ethan Hunt',
    phone: '5678901234',
    amount: 750,
    createdAt: substractDays(today, 15).toISOString(),
    status: 'active',
    settledAt: null,
  },
];
