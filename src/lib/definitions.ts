export type Loan = {
  id: string;
  name: string;
  phone: string;
  otherName?: string | null;
  amount: number;
  createdAt: string;
  settledAt?: string | null;
  status: 'active' | 'settled' | 'overdue';
};
