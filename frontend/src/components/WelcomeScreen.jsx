import { BrainLogoIcon } from "./Icons";
import { SuggestedQuestions } from "./SuggestedQuestions";

export function WelcomeScreen({ onSelectQuestion, disabled }) {
  return (
    <section className="welcome-screen" aria-label="Welcome">
      <div className="welcome-emblem" aria-hidden="true">
        <BrainLogoIcon size={28} />
      </div>
      <h2 className="welcome-heading">Let&apos;s understand the human mind.</h2>
      <p className="welcome-description">
        Explore psychology concepts, understand human behavior, and discover
        insights from your psychology knowledge base.
      </p>

      <div className="suggested-section">
        <div className="suggested-label">Suggested questions</div>
        <SuggestedQuestions onSelect={onSelectQuestion} disabled={disabled} />
      </div>
    </section>
  );
}
