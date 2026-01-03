from .agents import RewriterAgent, ReviewerAgent
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def process_text(text: str) -> dict:
    """
    Multi-Agent Pipeline:
    1. RewriterAgent generates candidates.
    2. ReviewerAgent selects the best one.
    """
    logger.info("Starting multi-agent processing...")
    
    # Initialize Agents
    rewriter = RewriterAgent(role="rewriter")
    reviewer = ReviewerAgent(role="reviewer")
    
    # Step 1: Rewrite
    logger.info("Agent 1 (Rewriter) working...")
    candidates = rewriter.process(text)
    logger.info(f"Generated {len(candidates)} candidates.")
    
    # Step 2: Review
    logger.info("Agent 2 (Reviewer) working...")
    result = reviewer.process(text, candidates)
    
    logger.info("Processing complete.")
    
    return {
        "original_text": text,
        "rewritten_text": result["rewritten_text"],
        "semantic_similarity": result["semantic_similarity"],
        "plagiarism_score": result["plagiarism_score"]
    }
