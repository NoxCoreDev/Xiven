import { beforeEach, describe, expect, it, vi } from "vitest";

const createApplication = vi.fn().mockResolvedValue(1);
const createContactMessage = vi.fn().mockResolvedValue(1);
const notifyOwner = vi.fn().mockResolvedValue(true);

vi.mock("./db", () => ({
  createApplication,
  createContactMessage,
  listApplications: vi.fn().mockResolvedValue([]),
  listContactMessages: vi.fn().mockResolvedValue([]),
  setApplicationStatus: vi.fn(),
  getUserByOpenId: vi.fn(),
  upsertUser: vi.fn(),
}));
vi.mock("./_core/notification", () => ({ notifyOwner }));

const { appRouter } = await import("./routers");

const ctx = (user: unknown = null) =>
  ({ user, req: { ip: Math.random().toString(), headers: {} }, res: { clearCookie: vi.fn() } }) as never;

const valid = {
  category: "developer" as const,
  fullName: "Ada Lovelace",
  email: "ada@example.com",
  country: "UK",
  motivation: "I want to build.",
  details: { devStack: "TypeScript", marketingSkills: ["SEO"] },
  language: "en" as const,
};

describe("applications", () => {
  beforeEach(() => vi.clearAllMocks());

  it("stores a valid application and notifies the team", async () => {
    const caller = appRouter.createCaller(ctx());
    await expect(caller.applications.submit(valid)).resolves.toEqual({ success: true });
    expect(createApplication).toHaveBeenCalledOnce();
    expect(JSON.parse(createApplication.mock.calls[0][0].details)).toMatchObject({ devStack: "TypeScript" });
    expect(notifyOwner).toHaveBeenCalledOnce();
  });

  it("still succeeds when the notification service fails", async () => {
    notifyOwner.mockRejectedValueOnce(new Error("down"));
    const caller = appRouter.createCaller(ctx());
    await expect(caller.applications.submit(valid)).resolves.toEqual({ success: true });
  });

  it("silently drops honeypot submissions", async () => {
    const caller = appRouter.createCaller(ctx());
    await caller.applications.submit({ ...valid, website: "http://spam.example" });
    expect(createApplication).not.toHaveBeenCalled();
  });

  it("rejects an invalid email", async () => {
    const caller = appRouter.createCaller(ctx());
    await expect(caller.applications.submit({ ...valid, email: "nope" })).rejects.toThrow();
  });

  it("rate-limits repeated submissions from one client", async () => {
    const same = { user: null, req: { ip: "1.2.3.4", headers: {} }, res: {} } as never;
    const caller = appRouter.createCaller(same);
    for (let i = 0; i < 5; i++) await caller.applications.submit(valid);
    await expect(caller.applications.submit(valid)).rejects.toThrow(/Too many/);
  });

  it("only lets admins list applications", async () => {
    await expect(appRouter.createCaller(ctx()).applications.list()).rejects.toThrow();
    await expect(appRouter.createCaller(ctx({ id: 1, role: "user" })).applications.list()).rejects.toThrow();
    await expect(appRouter.createCaller(ctx({ id: 1, role: "admin" })).applications.list()).resolves.toEqual([]);
  });

  it("stores contact messages", async () => {
    const caller = appRouter.createCaller(ctx());
    await caller.contact.submit({ name: "Ada", email: "ada@example.com", message: "Hello", language: "fr" });
    expect(createContactMessage).toHaveBeenCalledOnce();
  });
});
