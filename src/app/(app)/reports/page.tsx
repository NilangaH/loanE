import { HandCoins, Landmark, PiggyBank, Scale } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { loans } from '@/lib/data';
import { formatCurrency } from '@/lib/utils';

export default function ReportsPage() {
  const totalLoaned = loans.reduce((sum, loan) => sum + loan.amount, 0);
  const totalSettled = loans
    .filter((loan) => loan.status === 'settled')
    .reduce((sum, loan) => sum + loan.amount, 0);
  const totalOutstanding = totalLoaned - totalSettled;
  const activeLoans = loans.filter((loan) => loan.status !== 'settled').length;
  const settledLoansCount = loans.filter((loan) => loan.status === 'settled').length;

  const stats = [
    {
      title: 'Total Loaned Amount',
      value: formatCurrency(totalLoaned),
      icon: Landmark,
    },
    {
      title: 'Total Outstanding',
      value: formatCurrency(totalOutstanding),
      icon: Scale,
    },
    {
      title: 'Total Settled',
      value: formatCurrency(totalSettled),
      icon: PiggyBank,
    },
    {
      title: 'Active / Settled Loans',
      value: `${activeLoans} / ${settledLoansCount}`,
      icon: HandCoins,
    },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Reports</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* A more detailed report table could be added here in the future */}
    </div>
  );
}
