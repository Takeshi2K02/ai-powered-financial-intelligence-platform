# AI Engine Service — Placeholder

This service will host the core AI pipeline components:

## Planned Modules

| Module | Description | Status |
|---|---|---|
| `rag/` | Retrieval-Augmented Generation pipeline | 🔜 Planned |
| `agents/` | LangGraph / LangChain agentic workflows | 🔜 Planned |
| `embeddings/` | Document embedding & vector upsert pipeline | 🔜 Planned |
| `ingestion/` | Document ingestion (PDF, XBRL, SEC filings) | 🔜 Planned |
| `llm/` | Gemini / Vertex AI client wrappers | 🔜 Planned |

## Integration Points

- **Vector DB**: Pinecone — stores document chunk embeddings
- **LLM**: Gemini via Vertex AI — generation and reasoning
- **Storage**: Azure Blob Storage — raw document storage
- **API**: Exposed as internal FastAPI microservice or integrated into `apps/api`

## Technology Decisions (TBD)

- LangChain vs LlamaIndex for orchestration
- LangGraph for stateful agent workflows
- Structured outputs via Pydantic + Gemini function calling
