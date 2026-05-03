import sys, json, traceback
from pathlib import Path

# Usage: python flan_worker.py payload.json
if __name__ == '__main__':
    try:
        if len(sys.argv) < 2:
            print(json.dumps({"error": "No payload file provided"}))
            sys.exit(2)
        payload_path = Path(sys.argv[1])
        payload = json.loads(payload_path.read_text())
        prompt = payload.get('prompt', '')
        max_new_tokens = payload.get('max_new_tokens', 256)

        # Resolve model path relative to project root, but fall back to downloading
        # from HuggingFace if local weights are missing (common when LFS download fails).
        project_root = Path(__file__).resolve().parents[1]
        local_model_dir = project_root / 'src' / 'agents' / 'rag_system' / 'models' / 'flan-t5-small'

        allow_download = str(
            __import__("os").environ.get("RAG_ALLOW_MODEL_DOWNLOAD", "true")
        ).lower() in ("1", "true", "yes", "on")

        model_ref: str
        if local_model_dir.exists() and any(
            (local_model_dir / f).exists() for f in ("model.safetensors", "pytorch_model.bin", "tf_model.h5")
        ):
            model_ref = str(local_model_dir)
        elif allow_download:
            model_ref = "google/flan-t5-small"
        else:
            raise OSError(
                f"FLAN-T5 model not found at {local_model_dir}. "
                "Set RAG_ALLOW_MODEL_DOWNLOAD=true to download at runtime."
            )

        from transformers import pipeline
        qa = pipeline('text2text-generation', model=model_ref, device=-1)

        out = qa(prompt, max_new_tokens=max_new_tokens, do_sample=False)
        # out is a list of dicts
        generated_text = out[0].get('generated_text', '') if out else ''

        print(json.dumps({"generated_text": generated_text}))
        sys.exit(0)
    except Exception as e:
        traceback.print_exc()
        print(json.dumps({"error": str(e)}))
        sys.exit(3)
