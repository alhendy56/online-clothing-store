import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  products: router({
    getAll: publicProcedure.query(async () => {
      const { getAllProducts } = await import('./db');
      return getAllProducts();
    }),
    getCategories: publicProcedure.query(async () => {
      const { getCategories } = await import('./db');
      return getCategories();
    }),
    getById: publicProcedure.input((input: unknown) => {
      const id = (input as any)?.id;
      if (typeof id !== 'number') throw new Error('Invalid product id');
      return id;
    }).query(async ({ input }) => {
      const { getProductById } = await import('./db');
      return getProductById(input);
    }),
    getByCategory: publicProcedure.input((input: unknown) => {
      const categoryId = (input as any)?.categoryId;
      if (typeof categoryId !== 'number') throw new Error('Invalid category id');
      return categoryId;
    }).query(async ({ input }) => {
      const { getProductsByCategory } = await import('./db');
      return getProductsByCategory(input);
    }),
  }),

  cart: router({
    getCart: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return [];
      const { getCartByUserId } = await import('./db');
      return getCartByUserId(ctx.user.id);
    }),
    addToCart: publicProcedure.input((input: unknown) => {
      const { productId, quantity } = input as any;
      if (typeof productId !== 'number' || (quantity && typeof quantity !== 'number')) {
        throw new Error('Invalid input');
      }
      return { productId, quantity: quantity || 1 };
    }).mutation(async ({ input, ctx }) => {
      if (!ctx.user) throw new Error('Not authenticated');
      const { addToCart } = await import('./db');
      await addToCart(ctx.user.id, input.productId, input.quantity);
      return { success: true };
    }),
  }),
});

export type AppRouter = typeof appRouter;
