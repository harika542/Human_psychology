import {
  BookOpenIcon,
  BrainLogoIcon,
  ChatIcon,
  InfoIcon,
  LayersIcon,
  NeuralNetworkArt,
} from "./Icons";

const NAV_ITEMS = [
  { id: "Chat", label: "Chat", Icon: ChatIcon },
  { id: "About Psychology", label: "About Psychology", Icon: InfoIcon },
  { id: "How It Works", label: "How It Works", Icon: LayersIcon },
  { id: "Sources", label: "Sources", Icon: BookOpenIcon },
];

export function Sidebar({ activeView, onSelectView }) {
  return (
    <aside className="sidebar" aria-label="Application navigation">
      <div className="sidebar-brand">
        <div className="brand-mark" aria-hidden="true">
          <BrainLogoIcon size={22} />
        </div>
        <div className="brand-text">
          <div className="brand-title">MindSpace</div>
          <div className="brand-product">Human Psychology</div>
          <div className="brand-subtitle">Explore · Learn · Understand</div>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Primary">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeView === id;
          return (
            <button
              key={id}
              type="button"
              className={isActive ? "nav-item active" : "nav-item"}
              aria-current={isActive ? "page" : undefined}
              onClick={() => onSelectView(id)}
            >
              <span className="nav-icon">
                <Icon size={16} />
              </span>
              <span className="nav-label">{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <blockquote className="sidebar-quote">
          “The mind is not a vessel to be filled, but a fire to be kindled.”
          <cite>— Plutarch</cite>
        </blockquote>
        <div className="sidebar-illustration" aria-hidden="true">
          <NeuralNetworkArt />
        </div>
      </div>
    </aside>
  );
}
