# ADR 0003: Vector search for unstructured workspace content

Status: proposed (not started)

## Context

The workspace assistant (Sage, `vivaworkbench-api/src/ai/assistant.ts`) answers questions by calling read tools that query Postgres live. That works well for structured records such as shifts, workers, participants and invoices, because exact queries return exact answers.

It does not work for free text that people search by meaning, for example "has anyone recorded falls for this participant?" or "what does our policy say about medication refusals?". Keyword search misses paraphrases, and the assistant cannot read every note or document on each question. Embedding that text as vectors and searching by similarity solves this.

## Decision

Store embeddings in the existing Aiven PostgreSQL database using the `pgvector` extension, not in a separate vector database (Pinecone, Weaviate, Qdrant and similar).

Reasons:

- **Tenant isolation stays in one place.** Every embedding row carries `organisation_id` and is filtered in the same SQL query, following ADR 0002. A separate store would need that rule re-implemented and kept consistent.
- **No second system to sync.** Embeddings live next to their source rows: one backup, one access model, one audit trail, and deletes cascade.
- **Scale is ample.** pgvector with an HNSW index comfortably handles millions of vectors, far beyond what an internal tool for providers will reach.
- **Already available.** Aiven PostgreSQL supports `CREATE EXTENSION vector;`.

Revisit only if vector volume or query latency outgrows Postgres in measurement.

## What to vectorize

Only unstructured text that people search by meaning:

| Source | Table / column | Priority |
|---|---|---|
| Participant documents (plans, agreements, assessments, reports) | `participant_documents.content` (bytes; needs text extraction) | 1 — start here |
| Organisation policies and procedures | not stored yet | 1 |
| Participant case notes | `participant_notes.body` | 2 — sensitive, see below |
| Shift completion notes | `shifts.completion_note` | 2 — sensitive, see below |
| Candidate notes and CVs | `candidates.notes` | 3 |
| Inbox emails | unified inbox | 3 |

Do **not** vectorize structured records (shifts, employees, participants' core fields, invoices, payroll). Sage's existing read tools query those exactly.

## Privacy and consent

Case notes, NDIS plans and assessments are sensitive health information. Today the code deliberately never sends case notes or NDIS numbers to any AI provider. Vectorizing this content sends it to an embeddings provider, and search results are then sent to Claude when Sage answers.

Before priority-2 sources are embedded:

- The business must explicitly approve sending this content to external AI providers, with reference to the Privacy Act, the NDIS Practice Standards and participant consent records (`participant_consents`).
- Data residency must be confirmed for each provider (where the text is processed and whether it is retained).
- Embedding must be opt-in **per organisation**, using the same pattern as shift note drafting (`AI_NOTE_EXTERNAL_PROCESSING_ENABLED` plus an allow-list).
- Before text is embedded, strip identifiers that are not needed for search (NDIS numbers, phone numbers, email addresses).

## Design outline

**Embeddings provider.** Anthropic does not offer an embeddings API. Use OpenAI `text-embedding-3-small` (1536 dimensions; the project already has an OpenAI key) or Voyage AI (Anthropic's recommended partner). Make it configurable, like the other AI features:

```bash
AI_EMBEDDINGS_PROVIDER=openai        # openai | voyage
AI_EMBEDDINGS_MODEL=text-embedding-3-small
VOYAGE_API_KEY=
AI_EMBEDDINGS_ENABLED=false
AI_EMBEDDINGS_ALLOWED_ORGANISATIONS=
```

Changing the model or the dimensions requires re-embedding everything, so record the model on each row.

**Schema** (new Drizzle migration in `vivaworkbench-api/drizzle/`):

```sql
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE content_embeddings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organisation_id uuid NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
  source_type text NOT NULL,          -- 'participant_document' | 'participant_note' | ...
  source_id uuid NOT NULL,
  participant_id uuid REFERENCES participants(id) ON DELETE CASCADE,
  chunk_index integer NOT NULL,
  content text NOT NULL,              -- the chunk text shown to the model
  content_hash text NOT NULL,         -- skip re-embedding unchanged text
  model text NOT NULL,
  embedding vector(1536) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (source_type, source_id, chunk_index)
);
CREATE INDEX ON content_embeddings USING hnsw (embedding vector_cosine_ops);
CREATE INDEX ON content_embeddings (organisation_id, source_type);
```

**Ingestion.**

1. When a source row is created, updated or deleted, write an outbox job (ADR 0001); do not embed inside the request.
2. A background worker extracts text (PDF/DOCX for documents), splits it into chunks of about 500–800 tokens with some overlap, embeds the chunks in batches, and upserts them.
3. Delete a source's embeddings when the source is deleted.
4. Provide a backfill command for existing rows, for example `npm run ai:embed -- --source participant_document`.

**Retrieval.** Add a `search_workspace_content` tool to Sage:

- Always filter by `organisation_id`, and by what the caller's role may read (`can(role, ...)`, as the existing tools do).
- Return the top 5–8 chunks with their source name and link, so the answer can cite them.
- Combine similarity with simple filters (participant, source type, date range) where the question names them.

## Rollout

1. Enable `pgvector` and add the table; ship ingestion and the search tool for participant documents only, behind the feature flags.
2. Measure on real questions from one pilot organisation: relevance of the top results, answer quality and cost.
3. Add priority-2 sources only after the privacy decision above is recorded.

## Consequences

- Adds an embeddings provider dependency and per-document embedding cost (small: cents per thousand pages).
- Adds a background worker and an outbox consumer.
- Database size grows by about 6 KB per chunk (1536 float32 values plus text).
- The assistant can answer questions over documents and notes, with cited sources, without sending the whole workspace to the model.
