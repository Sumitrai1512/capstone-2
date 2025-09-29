import { z } from 'zod';

export const loginScheme = z.object({
  email: z
    .string()
    .nonempty('Email is required')
    .email('Please enter a valid email'),

  password: z
    .string()
    .nonempty('Password is required'),

  rememberMe: z.boolean().optional(),
});

export type LoginFormData = z.infer<typeof loginScheme>;
