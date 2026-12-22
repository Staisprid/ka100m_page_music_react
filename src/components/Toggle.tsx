export function Toggle({
  on,
  onChange,
  ariaLabel,
  style,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  ariaLabel: string;
  style?: React.CSSProperties;
}) {
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={() => onChange(!on)}
      style={{
        width: 40,
        height: 22,
        borderRadius: 11,
        border: 'none',
        cursor: 'pointer',
        position: 'relative',
        background: on
          ? 'linear-gradient(90deg, #34c979, #4cd990)'
          : 'rgba(255,255,255,0.15)',
        transition: 'background 0.2s',
        flexShrink: 0,
        padding: 0,
        ...style,
      }}
    >
      <span
        style={{
          position: 'absolute',
          top: 3,
          left: on ? 21 : 3,
          width: 16,
          height: 16,
          borderRadius: '50%',
          background: '#fff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.4)',
          transition: 'left 0.2s',
        }}
      />
    </button>
  );
}