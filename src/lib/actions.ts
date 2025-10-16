'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const loanSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  phone: z.string().regex(/^\d{10,15}$/, { message: 'Please enter a valid phone number.' }),
  otherName: z.string().optional(),
  amount: z.coerce.number().positive({ message: 'Amount must be a positive number.' }),
});

export type State = {
  errors?: {
    name?: string[];
    phone?: string[];
    amount?: string[];
  };
  message?: string | null;
};

export async function createLoan(prevState: State, formData: FormData) {
  const validatedFields = loanSchema.safeParse({
    name: formData.get('name'),
    phone: formData.get('phone'),
    otherName: formData.get('otherName'),
    amount: formData.get('amount'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Missing Fields. Failed to Create Loan.',
    };
  }

  // Simulate database write
  console.log('Creating loan:', validatedFields.data);
  
  revalidatePath('/');
  
  return {
    message: 'Loan created successfully.',
  };
}

export async function settleLoan(loanId: string) {
  if (!loanId) {
    return { message: 'Loan ID is required.' };
  }
  
  // Simulate database write
  console.log('Settling loan with ID:', loanId);
  
  revalidatePath('/');

  return {
    message: 'Loan settled successfully.'
  }
}
