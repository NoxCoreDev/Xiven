import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import { getSessionCookieOptions } from "./_core/cookies";
import { notifyOwner } from "./_core/notification";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";
import {
  createApplication,
  createContactMessage,
  listApplications,
  listContactMessages,
  setApplicationStatus,
} from "./db";
import { clientKey, isRateLimited } from "./rateLimit";

const text = (max: number) => z.string().trim().min(1).max(max);
const language = z.enum(["fr", "en"]).default("fr");

const detailsSchema = z.record(
  z.string().max(60),
  z.union([z.string().max(3000), z.array(z.string().max(200)).max(30)])
);

const applicationInput = z.object({
  category: z.enum(["developer", "marketing", "investor"]),
  fullName: text(200),
  email: z.email().max(320),
  country: text(120),
  motivation: text(4000),
  details: detailsSchema.default({}),
  language,
  /** Honeypot: real visitors never fill this hidden field. */
  website: z.string().max(200).optional(),
});

const contactInput = z.object({
  name: text(200),
  email: z.email().max(320),
  message: text(4000),
  language,
  website: z.string().max(200).optional(),
});

/** Notifications are best-effort: the submission is already saved when this runs. */
async function tryNotify(title: string, content: string) {
  try {
    await notifyOwner({ title, content });
  } catch (error) {
    console.warn("[Notification] Could not notify owner:", error);
  }
}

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

  applications: router({
    submit: publicProcedure.input(applicationInput).mutation(async ({ input, ctx }) => {
      if (input.website) return { success: true } as const; // bot caught by honeypot
      if (isRateLimited(`application:${clientKey(ctx.req)}`)) {
        throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Too many submissions. Please try again later." });
      }
      const { website: _website, details, ...rest } = input;
      await createApplication({ ...rest, details: JSON.stringify(details) });
      const summary = Object.entries(details)
        .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
        .join("\n");
      await tryNotify(
        `Nouvelle candidature Xiven (${input.category}) — ${input.fullName}`,
        `${input.fullName} <${input.email}> — ${input.country}\n\nMotivation :\n${input.motivation}\n\n${summary}`
      );
      return { success: true } as const;
    }),
    list: adminProcedure.query(() => listApplications()),
    setStatus: adminProcedure
      .input(z.object({ id: z.number().int().positive(), status: z.enum(["new", "reviewing", "accepted", "declined"]) }))
      .mutation(async ({ input }) => {
        await setApplicationStatus(input.id, input.status);
        return { success: true } as const;
      }),
  }),

  contact: router({
    submit: publicProcedure.input(contactInput).mutation(async ({ input, ctx }) => {
      if (input.website) return { success: true } as const;
      if (isRateLimited(`contact:${clientKey(ctx.req)}`)) {
        throw new TRPCError({ code: "TOO_MANY_REQUESTS", message: "Too many messages. Please try again later." });
      }
      const { website: _website, ...rest } = input;
      await createContactMessage(rest);
      await tryNotify(`Nouveau message de contact — ${input.name}`, `${input.name} <${input.email}>\n\n${input.message}`);
      return { success: true } as const;
    }),
    list: adminProcedure.query(() => listContactMessages()),
  }),
});

export type AppRouter = typeof appRouter;
