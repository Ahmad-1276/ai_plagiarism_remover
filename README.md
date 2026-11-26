# AI Plagiarism Remover

A multi-agent AI tool that rewrites text while preserving its meaning. A **Rewriter** agent generates several candidates, then a **Reviewer** agent scores them for semantic similarity and originality and returns the best one.

Built with FastAPI, OpenAI `gpt-4o-mini`, and a lightweight vanilla JavaScript frontend.

![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

## How it works

1. **Rewriter agent** — produces multiple rewritten versions of the input.
2. **Reviewer agent** — compares every candidate with the original, scoring meaning preservation and uniqueness.
3. **Pipeline** — returns the highest-scoring rewrite plus both scores.

```
input text
   │
   ▼
RewriterAgent ──► candidates
   │
   ▼
ReviewerAgent ──► best rewrite + semantic similarity + plagiarism score
```

## Features

- Multi-agent rewrite/review pipeline
- Meaning-preservation and originality scoring
- Simple web UI served by FastAPI
- No local ML models or heavy dependencies
- Configurable through a single `.env` file

## Tech stack

- **Backend:** Python, FastAPI, Uvicorn
- **AI:** OpenAI `gpt-4o-mini`
- **Frontend:** HTML, CSS, vanilla JavaScript
- **Config:** python-dotenv

## Project structure

```
.
├── core/
│   ├── agents.py      # Rewriter and Reviewer agents
│   └── pipeline.py    # Agent orchestration
├── static/            # Frontend (HTML/CSS/JS)
├── main.py            # FastAPI entry point
├── requirements.txt
└── .env.example
```

## Getting started

**Prerequisites:** Python 3.10+ and an [OpenAI API key](https://platform.openai.com/api-keys).

```bash
git clone https://github.com/Ahmad-1276/ai_plagiarism_remover.git
cd ai_plagiarism_remover

python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

pip install -r requirements.txt

cp .env.example .env
# open .env and set OPENAI_API_KEY=sk-...

python main.py
```

Open <http://localhost:8000>.

## API

### `POST /api/rewrite`

```json
{ "text": "Text to rewrite" }
```

Response:

```json
{
  "original_text": "...",
  "rewritten_text": "...",
  "semantic_similarity": 0.94,
  "plagiarism_score": 0.08
}
```

## Configuration

| Variable | Description |
| --- | --- |
| `OPENAI_API_KEY` | OpenAI API key used by both agents |

## Responsible use

This project is intended as a writing aid — for rephrasing your own content, learning, and editing. Do not use it to misrepresent authorship or violate academic or publishing policies.

## License

MIT — see [LICENSE](LICENSE).
