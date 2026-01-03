# AI Plagiarism Remover (Multi-Agent)

An AI-powered tool to rewrite text while preserving its original meaning, using a **Multi-Agent System** powered by OpenAI's `gpt-4o-mini`.

## Features
- **Multi-Agent Architecture**:
  - **Rewriter Agent**: Generates undetectable, unique variations of your text.
  - **Reviewer Agent**: Evaluates candidates for semantic preservation and uniqueness to pick the best one.
- **Lightweight**: No heavy local machine learning models required.

## Prerequisites
- Python 3.8 or higher
- [OpenAI API Key](https://platform.openai.com/api-keys)

## Installation

1. Create a virtual environment:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure Environment**:
   Ensure `.env` is inside the `app/` directory:
   ```bash
   cp app/.env.example app/.env
   ```
   Open `app/.env` and add your OpenAI API Key.

## Running the Project

1. Navigate to the `app/` directory:
   ```bash
   cd app
   ```

2. Run the application:
   ```bash
   python3 main.py
   ```
   
3. Open http://localhost:8000 in your browser.
   http://localhost:8000

## Project Structure
- `core/agents.py`: Rewriter and Reviewer agent logic.
- `core/pipeline.py`: Orchestrator for the agent workflow.
- `static/`: Frontend assets.
- `main.py`: FastAPI application entry point.
