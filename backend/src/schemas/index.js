import { z } from 'zod';

export const idSchema = z.coerce.number().int().positive();

export const productSchema = z.strictObject({
  sku: z.string().trim().min(1).max(40),
  name: z.string().trim().min(1).max(120),
  price: z.number().positive().max(99999999.99).multipleOf(0.01),
});

export const warehouseSchema = z.strictObject({
  name: z.string().trim().min(1).max(100),
});
