import {
  ArrowUpRightIcon,
  CognitionIcon,
  MemoryIcon,
  NeuronIcon,
  WellbeingIcon,
} from "./Icons";

const SUGGESTED_QUESTIONS = [
  {
    id: "emotions-memory",
    title: "Emotions and Memory",
    question: "How do emotions influence memory?",
    Icon: MemoryIcon,
  },
  {
    id: "cognitive-psychology",
    title: "Cognitive Psychology",
    question: "How does human thinking work?",
    Icon: CognitionIcon,
  },
  {
    id: "well-being",
    title: "Human Well-being",
    question: "What is subjective well-being?",
    Icon: WellbeingIcon,
  },
  {
    id: "human-brain",
    title: "The Human Brain",
    question: "How do neurons communicate?",
    Icon: NeuronIcon,
  },
];

export function SuggestedQuestions({ onSelect, disabled }) {
  return (
    <div className="suggested-grid" role="list">
      {SUGGESTED_QUESTIONS.map(({ id, title, question, Icon }) => (
        <button
          key={id}
          type="button"
          className="suggested-card"
          onClick={() => onSelect(question)}
          disabled={disabled}
        >
          <span className="suggested-icon" aria-hidden="true">
            <Icon size={18} />
          </span>
          <span className="suggested-body">
            <span className="suggested-title">{title}</span>
            <span className="suggested-question">{question}</span>
          </span>
          <span className="suggested-arrow" aria-hidden="true">
            <ArrowUpRightIcon size={14} />
          </span>
        </button>
      ))}
    </div>
  );
}
