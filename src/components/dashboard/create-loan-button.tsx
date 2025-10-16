'use client';

import { useState, useEffect, useActionState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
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
import { useFormStatus } from 'react-dom';

const loanSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  phone: z.string().regex(/^\d{10,15}$/, { message: 'Please enter a valid phone number.' }),
  otherName: z.string().optional(),
  amount: z.coerce.number().positive({ message: 'Amount must be a positive number.' }),
});

type LoanFormData = z.infer<typeof loanSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? 'Creating...' : 'Create Loan'}</Button>;
}

export function CreateLoanButton() {
  const [open, setOpen] = useState(false);
  const { toast } = useToast();
  const initialState: State = { message: null, errors: {} };
  
  // The form action now directly uses createLoan.
  // The `state` will be updated with the return value of createLoan.
  const [state, formAction] = useActionState(createLoan, initialState);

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
  
  // We no longer need to manually create FormData and call dispatch.
  // React's `action` prop on the form handles this.
  const onSubmit: SubmitHandler<LoanFormData> = data => {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('phone', data.phone);
      if(data.otherName) formData.append('otherName', data.otherName);
      formData.append('amount', data.amount.toString());
      formAction(formData);
  };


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
        {/* The form's action is now handled by the useActionState hook */}
        <form action={form.handleSubmit(onSubmit)} className="space-y-4">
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
