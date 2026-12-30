
import json
from app.retrieval.vector_store import client, COLLECTION_NAME

chunks = []
offset = None

while True:
    records, next_offset = client.scroll(
        collection_name=COLLECTION_NAME,
        limit=256,
        offset=offset,
        with_payload=True,
        with_vectors=False,
    )

    for record in records:
        payload = record.payload or {}

        chunks.append({
            "id": str(record.id),
            "book_name": payload.get("book_name", "Unknown"),
            "page": payload.get("page", "Unknown"),
            "start_index": payload.get("start_index", "Unknown"),
            "text": payload.get("text", ""),
        })

    if next_offset is None:
        break

    offset = next_offset

output_file = "chunks.json"

with open(output_file, "w", encoding="utf-8") as file:
    json.dump(chunks, file, ensure_ascii=False, indent=2)

print(f"Exported {len(chunks)} chunks to {output_file}")
