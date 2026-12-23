// Small snowflake button in the header. A slash through the icon means snow is off.
export default function SnowToggle({ enabled, onToggle }) {
  const hint = enabled ? "Turn snowfall off" : "Turn snowfall on";

  return (
    <button
      type="button"
      className="snow-toggle"
      aria-label="Snowfall"
      aria-pressed={enabled}
      title={hint}
      onClick={onToggle}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v20M3.34 7l17.32 10M3.34 17L20.66 7" />
        <path d="M9.5 3.5L12 6l2.5-2.5M9.5 20.5L12 18l2.5 2.5M3.2 10.4l3.4-.9-.9-3.4M17.4 17.9l-.9-3.4 3.4-.9M5.7 17.9l.9-3.4-3.4-.9M20.8 10.4l-3.4-.9.9-3.4" />
        {!enabled && <path className="snow-toggle-slash" d="M4 4l16 16" />}
      </svg>
    </button>
  );
}
