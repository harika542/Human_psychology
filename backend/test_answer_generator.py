
from app.generation.answer_generator import generate_answer


query = (
    "How do emotions influence human thinking, memory, "
    "attitudes, values, and beliefs?"
)

passages = [
    {
        "book_name": "textbook-noba (1).pdf",
        "page": 1058,
        "text": (
            "Emotions are connected to thoughts and memories. "
            "Memories are colored by the emotions felt when events "
            "occurred. Emotions serve as the basis of many attitudes, "
            "values, and beliefs. Emotions influence our thinking "
            "processes, sometimes constructively and sometimes not."
        ),
    }
]

result = generate_answer(query, passages)

print("\n--- Generated Answer ---")
print(result["answer"])

print("\n--- Sources ---")
for source in result["sources"]:
    print(f'{source["book_name"]}, page {source["page"]}')
