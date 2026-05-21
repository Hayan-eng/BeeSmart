const Ring = ({
  current,
  total,
  size,
  stroke,
  track,
  accent,
  textColor,
}) => {
  const safeTotal = Math.max(total, 1);
  const ratio = Math.min(Math.max(current / safeTotal, 0), 1);
  const r = (size - stroke) / 2;
  const cx = size / 2;
  const cy = size / 2;
  const len = 2 * Math.PI * r;
  const dash = `${len * ratio} ${len}`;
  const fontSize = size > 120 ? Math.round(size * 0.26) : Math.round(size * 0.34);

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        flexShrink: 0,
      }}
    >
      <svg
        width={size}
        height={size}
        style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}
        aria-hidden
      >
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={track}
          strokeWidth={stroke}
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={accent}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={dash}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: "'Fuzzy Bubbles', sans-serif",
          fontWeight: 700,
          color: textColor,
          fontSize,
          pointerEvents: 'none',
        }}
      >
        {current}/{total}
      </div>
    </div>
  );
};

const SketchCard = ({
  borderColor,
  innerBorderColor,
  title,
  ringProps,
}) => (
  <div
    className="result-mini-card"
    style={{
      border: `3px solid ${borderColor}`,
      borderRadius: 28,
      padding: '14px 10px 12px',
      flex: '1 1 0',
      minWidth: 100,
      maxWidth: 160,
      background: '#fff',
      boxShadow: `inset 0 0 0 1px ${innerBorderColor}, 0 2px 0 0 rgba(0,0,0,0.04)`,
    }}
  >
    <div
      style={{
        fontFamily: "'Fuzzy Bubbles', sans-serif",
        fontWeight: 700,
        fontSize: 15,
        color: '#222',
        textAlign: 'center',
        marginBottom: 8,
      }}
    >
      {title}
    </div>
    <div style={{ display: 'flex', justifyContent: 'center' }}>
      <Ring {...ringProps} />
    </div>
  </div>
);

const CloudScene = () => (
  <div
    style={{
      position: 'relative',
      height: 120,
      marginTop: -8,
      marginBottom: 8,
      pointerEvents: 'none',
    }}
  >
    <svg
      width="100%"
      height={120}
      viewBox="0 0 440 120"
      preserveAspectRatio="xMidYMid meet"
      style={{ overflow: 'visible' }}
      aria-hidden
    >
      <defs>
        <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e8f4ff" />
          <stop offset="100%" stopColor="#f5faff" />
        </linearGradient>
      </defs>
      <ellipse cx={90} cy={78} rx={52} ry={28} fill="url(#cloudGrad)" opacity={0.95} />
      <ellipse cx={130} cy={72} rx={44} ry={34} fill="url(#cloudGrad)" opacity={0.98} />
      <ellipse cx={220} cy={82} rx={68} ry={32} fill="url(#cloudGrad)" />
      <ellipse cx={295} cy={74} rx={48} ry={30} fill="url(#cloudGrad)" />
      <ellipse cx={345} cy={80} rx={58} ry={28} fill="url(#cloudGrad)" />
      <ellipse cx={185} cy={68} rx={40} ry={26} fill="#eef7ff" />
      <ellipse cx={255} cy={70} rx={42} ry={24} fill="#eef7ff" />

      {/* small shapes cluster (like reference) */}
      <circle cx={58} cy={58} r={8} fill="#FF9F1C" />
      <polygon points="75,82 82,93 93,93 84,101 87,114 75,107 63,114 66,101 57,93 68,93" fill="#2ECC71" transform="rotate(-8 78 93)" />
      <polygon points="42,105 46,117 58,117 48,124 52,138 42,129 31,138 36,124 26,117 39,117" fill="#e74c3c" />
      <polygon points="118,108 132,117 132,103" fill="#5D9CEC" />

      <text
        x={318}
        y={98}
        fontFamily="'Fuzzy Bubbles', Comic Sans MS, sans-serif"
        fontSize={56}
        fontWeight={700}
        fill="#bcd9f7"
      >
        A
      </text>
    </svg>
    <div
      style={{
        position: 'absolute',
        left: '50%',
        bottom: 18,
        transform: 'translateX(-50%)',
        fontSize: 44,
        lineHeight: 1,
      }}
      aria-hidden
    >
      🐻
    </div>
  </div>
);

const ResultCard = ({ results, onRestart }) => {
  const lt = results.letters;
  const snd = results.sounds;
  const clr = results.colors;

  return (
    <div className="result-card-wrap">
      <style>{`
        .result-card-wrap {
          margin-top: 90px;
          width: min(1000px, 94vw);
          margin-left: auto;
          margin-right: auto;
          background: #ffffff;
          border-radius: 36px;
          padding: 28px 24px 24px;
          box-shadow: 0 14px 40px rgba(0, 80, 120, 0.08), 0 2px 0 rgba(0,0,0,0.02);
          font-family: 'Fuzzy Bubbles', 'Comic Sans MS', sans-serif;
          transition: transform 0.26s ease, box-shadow 0.26s ease;
        }
        .result-card-wrap:hover {
          transform: translateY(-5px);
          box-shadow:
            0 24px 52px rgba(0, 80, 120, 0.11),
            0 12px 28px rgba(0, 0, 0, 0.06);
        }
        .result-hero-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 8px;
        }
        .result-hero-mute {
          color: #89c9e8;
          font-weight: 700;
          font-size: clamp(1.05rem, 3.5vw, 1.45rem);
        }
        .result-hero-accent {
          color: #FF9F1C;
          font-weight: 700;
          font-size: clamp(1.05rem, 3.5vw, 1.45rem);
        }
        .result-bee-em {
          font-size: clamp(2rem, 6vw, 2.75rem);
          line-height: 1;
        }
        .result-main-ring-wrap {
          position: relative;
          display: flex;
          justify-content: center;
          z-index: 1;
          margin-bottom: -24px;
        }
        .result-mini-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          margin-top: 28px;
        }
        .result-mini-card {
          transition: transform 0.2s ease, filter 0.2s ease;
        }
        .result-mini-card:hover {
          transform: translateY(-2px);
          filter: drop-shadow(0 10px 16px rgba(93, 156, 236, 0.16));
        }
        .result-play-row {
          text-align: center;
          margin-top: 26px;
        }
        .result-play-btn {
          border: none;
          border-radius: 999px;
          padding: 10px 28px;
          font-family: inherit;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          background-color: #FF9F1C;
          color: #fff;
          box-shadow: 0 6px 0 #d9850e, 0 8px 16px rgba(255,159,28,0.35);
          transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease;
        }
        .result-play-btn:hover {
          background-color: #ffb03d;
          transform: translateY(-3px);
          box-shadow: 0 9px 0 #d9850e, 0 14px 28px rgba(255,159,28,0.45);
        }
        .result-play-btn:focus-visible {
          outline: 3px solid #5D9CEC;
          outline-offset: 3px;
        }
        .result-play-btn:active {
          transform: translateY(2px);
          box-shadow: 0 4px 0 #d9850e, 0 5px 10px rgba(255,159,28,0.3);
        }
      `}</style>

      <div className="result-hero-row">
        <span>
          <span className="result-hero-mute">You&apos;re a&nbsp;</span>
          <span className="result-hero-accent">Bee</span>
          <span className="result-hero-mute">&nbsp;Hero!</span>
        </span>
        <span className="result-bee-em" aria-hidden>
          🐝
        </span>
      </div>

      <div className="result-main-ring-wrap">
        <Ring
          current={results.totalCorrect}
          total={results.totalQuestions}
          size={172}
          stroke={16}
          track="#dfe4ea"
          accent="#21854a"
          textColor="#21854a"
        />
      </div>

      <CloudScene />

      <div className="result-mini-row">
        <SketchCard
          borderColor="#f8aec0"
          innerBorderColor="rgba(248,174,192,0.45)"
          title="Letters"
          ringProps={{
            current: lt.correct,
            total: lt.total,
            size: 88,
            stroke: 10,
            track: '#dfe4ea',
            accent: '#e87a96',
            textColor: '#e87a96',
          }}
        />
        <SketchCard
          borderColor="#c9b9e8"
          innerBorderColor="rgba(150,126,218,0.35)"
          title="Phonics"
          ringProps={{
            current: snd.correct,
            total: snd.total,
            size: 88,
            stroke: 10,
            track: '#dfe4ea',
            accent: '#7b4fcd',
            textColor: '#7b4fcd',
          }}
        />
        <SketchCard
          borderColor="#9fd4f5"
          innerBorderColor="rgba(117,183,229,0.45)"
          title="Colors"
          ringProps={{
            current: clr.correct,
            total: clr.total,
            size: 88,
            stroke: 10,
            track: '#dfe4ea',
            accent: '#5eb5eb',
            textColor: '#5eb5eb',
          }}
        />
      </div>

      <div className="result-play-row">
        <button type="button" className="result-play-btn" onClick={onRestart}>
          Play Again 🚀
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
