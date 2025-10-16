'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, Send } from 'lucide-react';
import type { Loan } from '@/lib/definitions';
import { formatCurrency, generateSmsLink } from '@/lib/utils';
import { SettleLoanButton } from './settle-loan-button';

type LoansTableProps = {
  loans: Loan[];
};

const statusVariant: Record<Loan['status'], 'default' | 'destructive' | 'secondary'> = {
  active: 'default',
  overdue: 'destructive',
  settled: 'secondary',
};

export function LoansTable({ loans }: LoansTableProps) {
  return (
    <div className="w-full overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Borrower</TableHead>
            <TableHead className="hidden sm:table-cell">Phone</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="hidden md:table-cell">Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>
              <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {loans.map((loan) => (
            <TableRow key={loan.id}>
              <TableCell>
                <div className="font-medium">{loan.name}</div>
                {loan.otherName && <div className="text-sm text-muted-foreground">{loan.otherName}</div>}
              </TableCell>
              <TableCell className="hidden sm:table-cell">{loan.phone}</TableCell>
              <TableCell className="text-right">{formatCurrency(loan.amount)}</TableCell>
              <TableCell className="hidden md:table-cell">
                {new Date(loan.createdAt).toLocaleDateString()}
              </TableCell>
              <TableCell>
                <Badge variant={statusVariant[loan.status]} className="capitalize">
                  {loan.status}
                </Badge>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button aria-haspopup="true" size="icon" variant="ghost">
                      <MoreHorizontal className="h-4 w-4" />
                      <span className="sr-only">Toggle menu</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    {loan.status !== 'settled' && (
                      <SettleLoanButton loan={loan} />
                    )}
                    <DropdownMenuItem asChild>
                       <a href={generateSmsLink(loan.phone, `Hi ${loan.name}, this is a message regarding your loan of ${formatCurrency(loan.amount)} from our shop.`)}>
                        <Send className="mr-2 h-4 w-4" />
                        Send SMS
                      </a>
                    </DropdownMenuItem>
                    {loan.status === 'overdue' && (
                      <DropdownMenuItem asChild>
                        <a href={generateSmsLink(loan.phone, `Hi ${loan.name}, this is a friendly reminder to settle your overdue loan of ${formatCurrency(loan.amount)}.`)}>
                            <Send className="mr-2 h-4 w-4" />
                            Send Reminder
                        </a>
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
