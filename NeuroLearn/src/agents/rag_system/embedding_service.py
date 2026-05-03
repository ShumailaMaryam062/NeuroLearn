"""
Embedding Service
=================

Uses local HuggingFace model for embeddings (offline).
"""

from typing import List
from pathlib import Path
import os

from sentence_transformers import SentenceTransformer


class EmbeddingService:
    """Generate embeddings using local model."""
    
    def __init__(self, model_path: str = None):
        """
        Initialize embedding service with local model.
        
        Args:
            model_path: Path to local model (defaults to rag_system/models/all-MiniLM-L6-v2)
        """
        if model_path is None:
            # Use local model in rag_system folder
            model_path = Path(__file__).parent / "models" / "all-MiniLM-L6-v2"
        
        # Prefer local bundled model, but fall back to downloading from HuggingFace if missing.
        # This repo sometimes can't pull LFS weights, so runtime fallback is needed.
        local_path = Path(model_path)
        allow_download = (
            os.getenv("RAG_ALLOW_MODEL_DOWNLOAD", "true").lower()
            in ("1", "true", "yes", "on")
        )

        resolved: str
        if local_path.exists() and any(
            (local_path / f).exists() for f in ("model.safetensors", "pytorch_model.bin")
        ):
            resolved = str(local_path)
        elif allow_download:
            resolved = "sentence-transformers/all-MiniLM-L6-v2"
        else:
            raise OSError(
                f"Embedding model not found at {local_path}. "
                "Set RAG_ALLOW_MODEL_DOWNLOAD=true to download at runtime."
            )

        self.model_path = resolved
        self.model = SentenceTransformer(resolved)
    
    def embed_text(self, text: str) -> List[float]:
        """
        Generate embedding for single text.
        
        Args:
            text: Text to embed
            
        Returns:
            Embedding vector
        """
        embedding = self.model.encode(text)
        return embedding.tolist()
    
    def embed_texts(self, texts: List[str]) -> List[List[float]]:
        """
        Generate embeddings for multiple texts.
        
        Args:
            texts: List of texts
            
        Returns:
            List of embedding vectors
        """
        embeddings = self.model.encode(texts)
        return [emb.tolist() for emb in embeddings]
    
    def get_embedding_dimension(self) -> int:
        """Get embedding dimension."""
        return self.model.get_sentence_embedding_dimension()
