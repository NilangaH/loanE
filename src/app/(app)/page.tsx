import Image from 'next/image';
import { loans } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreateLoanButton } from '@/components/dashboard/create-loan-button';
import { LoansTable } from '@/components/dashboard/loans-table';

export default function DashboardPage() {
  const activeLoans = loans.filter((loan) => loan.status !== 'settled');
  const emptyStateImage = PlaceHolderImages.find(p => p.id === 'empty-state');


  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Dashboard</h1>
        <CreateLoanButton />
      </div>

      {activeLoans.length > 0 ? (
        <LoansTable loans={activeLoans} />
      ) : (
        <Card className="flex flex-col items-center justify-center p-8 text-center">
            <CardHeader>
                <CardTitle>No Active Loans</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center gap-4">
                {emptyStateImage && (
                    <Image
                        src={emptyStateImage.imageUrl}
                        alt={emptyStateImage.description}
                        width={300}
                        height={200}
                        className="rounded-lg"
                        data-ai-hint={emptyStateImage.imageHint}
                    />
                )}
                <p className="text-muted-foreground">Get started by creating a new loan.</p>
                <CreateLoanButton />
            </CardContent>
        </Card>
      )}
    </div>
  );
}
