---
title: "JobMatch"
order: 1
period: "2026"
summary: "Cross-platform ad-free job portal with multimodal binary PDF CV parsing, JWT-verified Edge Functions, UID-scoped Storage RLS, and automated Gradle APK CI/CD."
stack:
  - Flutter
  - Supabase
  - PostgreSQL / pgvector
  - Deno Edge Functions
  - Gemini API
repoUrl: "https://github.com/shaqwest/JobMatch"
---

## 1. Problem

Job seekers in Indonesian tech markets face ad-heavy portals and brittle keyword filters that fail to parse formatted PDF resumes accurately. JobMatch was built as an ad-free, cross-platform client that extracts structured candidate profiles directly from binary PDF CVs and ranks relevant roles semantically without exposing API keys or user documents on the client.

## 2. System Architecture

```text
+-------------------+       JWT + Binary PDF        +-------------------------+
|  Flutter Client   | ----------------------------> |  Supabase Storage (RLS) |
| (Android / Web)   |                               |  bucket/{uid}/cv.pdf    |
+-------------------+                               +-----------+-------------+
         |                                                      |
         | Authenticated RPC / REST                             | Service Read
         v                                                      v
+-------------------+       Multimodal Request      +-------------------------+
|  PostgreSQL +     | <---------------------------- |  Deno Edge Functions    |
|  pgvector Index   |      Structured JSON + Embed  |  (JWT Verified)         |
+-------------------+                               +-----------+-------------+
                                                                |
                                                                | Server-side Key
                                                                v
                                                    +-------------------------+
                                                    |       Gemini API        |
                                                    |  (PDF Parsing / Match)  |
                                                    +-------------------------+
```

## 3. Engineering Trade-Offs

- **Binary PDF Parsing via Edge Functions vs. Client-Side Text Extraction:** Client-side PDF libraries struggle with multi-column resume layouts and leak prompt logic. Routing binary PDFs through JWT-verified Deno Edge Functions keeps the Gemini API key off the device and preserves layout context during multimodal parsing.
- **UID-Scoped Storage RLS:** Files are restricted at the database policy layer (`auth.uid()` folder prefix) rather than relying on obfuscated URLs, ensuring candidates can only read or overwrite their own CVs.
- **PostgreSQL + pgvector vs. Dedicated Vector DB:** Keeping relational job metadata and embeddings in a single Supabase PostgreSQL instance avoids cross-database sync drift and reduces infrastructure overhead to zero extra services.

## 4. Verification & CI/CD

- **Automated Builds:** GitHub Actions compiles release Android APKs via Gradle on push, catching dependency or build-script regressions before manual testing.
- **Security Checks:** Storage RLS policies and Edge Function JWT validation are verified against unauthenticated and cross-UID requests to prevent unauthorized document access.