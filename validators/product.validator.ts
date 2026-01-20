import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(1),
  price: z.number().positive(),
  category: z.string().optional(),
  inStock: z.boolean()
});

export type ProductInput = z.infer<typeof productSchema>;
