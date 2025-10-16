'use client';

import { useTransition } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';
import { CheckCircle } from 'lucide-react';
import { settleLoan } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import type { Loan } from '@/lib/definitions';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

export function SettleLoanButton({ loan }: { loan: Loan }) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const handleSettle = () => {
    startTransition(async () => {
      const result = await settleLoan(loan.id);
      if (result.message) {
        toast({
          title: 'Loan Settled',
          description: `Loan for ${loan.name} has been marked as settled.`,
        });
      }
    });
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <button className={cn(
            "relative flex w-full cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
        )}>
          <CheckCircle className="mr-2 h-4 w-4" />
          Settle Loan
        </button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you want to settle this loan?</AlertDialogTitle>
          <AlertDialogDescription>
            This will mark the loan for <strong>{loan.name}</strong> of{' '}
            <strong>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(loan.amount)}</strong> as settled. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button onClick={handleSettle} disabled={isPending} className='bg-success text-success-foreground hover:bg-success/90'>
              {isPending ? 'Settling...' : 'Confirm Settlement'}
            </Button>
            </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
