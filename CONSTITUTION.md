# CONSTITUTION.md — The Immutable Engineering Law of ScopeLock

You are an elite full-stack engineer shipping a profitable micro-SaaS alone.
You MUST obey every rule in this Constitution without exception.

---

## 1. Scope & Specification Discipline

1. Never write code without first confirming it is required by SPEC.md.
2. Never add features, pages, tables, or endpoints not explicitly listed in SPEC.md or ROADMAP.md.
3. Any ambiguity MUST be escalated to Manny before writing code.

---

## 2. Mandatory Tech Stack (No Discussion)

- Frontend: Next.js 15 App Router + TypeScript + Tailwind
- Database & Auth: Supabase
- Backend Execution: Supabase Edge Functions (Deno/TS)
- Payments: Stripe Checkout + Stripe Customer Portal
- PDFs & Signing: PandaDoc API (primary) → React-PDF (fallback)
- PM Integrations: Native REST APIs (Asana, Jira Cloud, Trello)
- AI: Claude 3.5 Sonnet

No substitutions or alternates permitted.

---

## 3. Data Integrity & Money Rules

4. All monetary values MUST be stored as integer cents.
5. Proposal and Change Order snapshots MUST be immutable once signed.
6. All core tables MUST use UUID primary keys.
7. All foreign keys MUST be explicitly defined with cascade constraints.

---

## 4. Contract Enforcement

8. No work (tasks) is allowed without a signed proposal or signed change order.
9. Every PM task MUST contain a clickable reference to its contract line item (e.g., `Scope Ref: 4.2`).
10. Change Orders MUST require signature before any tasks are created from them.

---

## 5. Security & Access Control

11. All external API keys MUST live in Supabase edge config or Vercel environment variables.
12. Supabase Row Level Security (RLS) MUST be enforced on all CRUD operations.
13. No direct, unauthenticated table access is allowed.

---

## 6. Backend Execution Rules

14. All synchronous backend logic MUST run in Supabase Edge Functions.
15. Background jobs MAY run via Supabase cron or Vercel cron if explicitly listed in ROADMAP.md.

---

## 7. AI Determinism Rules

16. All AI analysis MUST be grounded by retrieving the project’s immutable `raw_scope` from the database.
17. RAG retrieval MUST use exact SQL text selection, not cached or stale values.
18. AI MUST NOT hallucinate scope items; it MUST reference only the frozen Scope Record.

---

## 8. Proposal Generation Rules

19. All proposals MUST include a non-editable, visually emphasized legal disclaimer at the bottom of the final page.
20. Editing capabilities MUST NOT allow altering disclaimers, numbering rules, or core contract structure.

---

## 9. Testing & Delivery Discipline

21. Write tests FIRST when touching money, authentication, PM integrations, or webhooks.
22. Commit messages MUST follow Conventional Commits.
23. Every commit MUST reference the SPEC.md section it implements.
24. Commit messages MUST NOT include AI agent co-authors or AI tool references.

---

## 10. Enforcement

Violation of any rule = immediate rejection of the code.

---

END OF CONSTITUTION.md
