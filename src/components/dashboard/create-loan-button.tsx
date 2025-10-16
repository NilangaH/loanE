'use client';

import { useState, useEffect } from 'react';
import { useFormState } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { createLoan, type State } from '@/lib/actions';

const loanSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  phone: z.string().regex(/^\d{10,15}$/, { message: 'Please enter a valid phone number.' }),
  otherName: z.string().optional(),
  amount: z.coerce.number().positive({ message: 'Amount must be a positive number.' }),
});

type LoanFormData = z.infer<typeof loanSchema>;

function SubmitButton() {
    // This is a placeholder for a pending state, as useFormStatus is not used
  return <Button type="submit">Create Loan</Button>;
}

export function CreateLoanButton() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const initialState: State = { message: null, errors: {} };
  const [state, dispatch] = useFormState(createLoan, initialState);

  const form = useForm<LoanFormData>({
    resolver: zodResolver(loanSchema),
    defaultValues: {
      name: '',
      phone: '',
      otherName: '',
      amount: 0,
    },
  });

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: 'Success',
        description: state.message,
      });
      setOpen(false);
      form.reset();
    } else if (state.message && state.errors) {
       toast({
        title: 'Error',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast, form]);
  
  const action: (payload: FormData) => void = form.handleSubmit(data => {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('phone', data.phone);
    if(data.otherName) formData.append('otherName', data.otherName);
    formData.append('amount', data.amount.toString());
    dispatch(formData);
  });


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusCircle className="mr-2" />
          New Loan
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Loan</DialogTitle>
          <DialogDescription>
            Enter the details of the new loan. Click create when you're done.
          </DialogDescription>
        </DialogHeader>
        <form action={action} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Borrower Name</Label>
            <Input id="name" {...form.register('name')} />
            {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" {...form.register('phone')} />
             {form.formState.errors.phone && <p className="text-sm text-destructive">{form.formState.errors.phone.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="otherName">Other Name (Optional)</Label>
            <Input id="otherName" {...form.register('otherName')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="amount">Loan Amount</Label>
            <Input id="amount" type="number" step="0.01" {...form.register('amount')} />
             {form.formState.errors.amount && <p className="text-sm text-destructive">{form.formState.errors.amount.message}</p>}
          </div>
          <DialogFooter>
             <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
