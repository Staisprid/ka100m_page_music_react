import React, { useState, useMemo, useEffect } from 'react';

const STORAGE_KEY = 'ka100m_snow_enabled';

// Сколько частиц в воздухе одновременно
const FLAKE_COUNT = 30;

// Символы: снежинки и ноты
const SYMBOLS = ['❄', '♪', '♫', '♬'];

// Детерминированный генератор псевдослучайных чисел (mulberry32).
// Чистая функция: при одном зерне всегда одна и та же последовательность.
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const styles = `
  .music-snow-layer {
    position: fixed;
    inset: 0;
    pointer-events: none;
    overflow: hidden;
    z-index: 9998;
  }
  .music-snow-flake {
    position: absolute;
    top: -60px;
    will-change: transform;
    animation-name: ms-fall;
    animation-timing-function: linear;
    animation-iteration-count: infinite;
  }
  /* Внутри частицы: снежинка плавно «перетекает» в ноту на середине пути */
  .music-snow-inner {
    position: relative;
    display: inline-block;
  }
  .ms-snow, .ms-note {
    display: inline-block;
    line-height: 1;
  }
  .ms-note {
    position: absolute;
    top: 0;
    left: 0;
    animation-name: ms-morph;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
  }
  .ms-snow {
    animation-name: ms-morph-snow;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
  }
  @keyframes ms-fall {
    0%   { transform: translateY(-60px) rotate(0deg); }
    100% { transform: translateY(110vh) rotate(360deg); }
  }
  /* Первая половина пути — снежинка, вторая — нота */
  @keyframes ms-morph {
    0%   { opacity: 0; transform: scale(0.6); }
    45%  { opacity: 0; transform: scale(0.6); }
    55%  { opacity: 1; transform: scale(1); }
    100% { opacity: 1; transform: scale(1); }
  }
  @keyframes ms-morph-snow {
    0%   { opacity: 1; transform: scale(1); }
    45%  { opacity: 1; transform: scale(1); }
    55%  { opacity: 0; transform: scale(0.6); }
    100% { opacity: 0; transform: scale(0.6); }
  }
  .music-snow-toggle {
    position: fixed;
    bottom: 18px;
    right: 18px;
    z-index: 9999;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid rgba(255, 255, 255, 0.5);
    background: rgba(106, 31, 208, 0.75);
    color: #fff;
    font-size: 20px;
    cursor: pointer;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
    transition: transform 0.2s ease, background 0.2s ease;
  }
  .music-snow-toggle:hover {
    transform: scale(1.1);
    background: rgba(139, 122, 232, 0.9);
  }
`;

interface Particle {
  id: number;
  left: number;      // % от ширины экрана
  delay: number;     // задержка старта, сек
  duration: number;  // время падения, сек
  size: number;      // размер шрифта, px
  snow: string;      // снежинка
  note: string;      // нота
  drift: number;     // лёгкий наклон при падении, град
}

// Фиксированное зерно: у каждой загрузки страницы одинаковая «карта» снегопада
const makeParticles = (): Particle[] => {
  const rand = mulberry32(20261223);
  return Array.from({ length: FLAKE_COUNT }, (_, i) => ({
    id: i,
    left: rand() * 100,
    delay: rand() * 18,
    duration: 12 + rand() * 12,
    size: 24 + rand() * 20,
    snow: '❄',
    note: SYMBOLS[1 + Math.floor(rand() * (SYMBOLS.length - 1))],
    drift: -40 + rand() * 80,
  }));
};

const MusicSnow: React.FC = () => {
  // Включён ли снег — читаем из localStorage один раз
  const [enabled, setEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) !== 'off';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {
      /* приватный режим — просто не сохраняем */
    }
  }, [enabled]);

  // Частицы генерируем один раз, чтобы не «прыгали» при перерисовках
  const particles = useMemo<Particle[]>(() => makeParticles(), []);

  if (!enabled) {
    return (
      <>
        <style>{styles}</style>
        <button
          className="music-snow-toggle"
          title="Включить снегопад"
          onClick={() => setEnabled(true)}
        >
          ❄
        </button>
      </>
    );
  }

  return (
    <>
      <style>{styles}</style>

      <div className="music-snow-layer" aria-hidden="true">
        {particles.map(p => (
          <div
            key={p.id}
            className="music-snow-flake"
            style={{
              left: `${p.left}%`,
              fontSize: `${p.size}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              color: '#eaf2ff',
              textShadow: '0 0 6px rgba(255, 255, 255, 0.6)',
              // лёгкий наклон, чтобы падение не было строго вертикальным
              rotate: `${p.drift}deg`,
            }}
          >
            <span className="music-snow-inner">
              <span
                className="ms-snow"
                style={{ animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }}
              >
                {p.snow}
              </span>
              <span
                className="ms-note"
                style={{
                  animationDuration: `${p.duration}s`,
                  animationDelay: `${p.delay}s`,
                  color: '#cfc0ff',
                  textShadow: '0 0 8px rgba(139, 122, 232, 0.8)',
                }}
              >
                {p.note}
              </span>
            </span>
          </div>
        ))}
      </div>

      <button
        className="music-snow-toggle"
        title="Выключить снегопад"
        onClick={() => setEnabled(false)}
      >
        🎵
      </button>
    </>
  );
};

export default MusicSnow;