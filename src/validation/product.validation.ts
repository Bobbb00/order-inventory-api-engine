import z from 'zod';

export const createProductSchema = z.object({
    name: z.string().min(2, "Nama minimal 2 karakter"),
    description: z.string().optional(),
    price: z.number().positive("harus angka positif"),
    stock: z.int().nonnegative("tidak boleh minus")
})

export const updateProductSchema =  createProductSchema.partial();

export const ProductQuerySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    search: z.string().optional()
})

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductQueryInput = z.infer<typeof ProductQuerySchema>;