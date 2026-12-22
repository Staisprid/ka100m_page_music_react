import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

type Lesson = { id: number; title: string; topic_group: string | null };
type Setting = { lesson_id: number; is_open: boolean; auto_bonus: boolean };

type LessonRow = {
  id: number;
  title: string;
  isOpen: boolean;
  isBonus: boolean;
};

type TopicGroup = {
  topic: string;
  lessons: LessonRow[];
};

const NO_TOPIC = 'Без темы';

// ---------- Стили ----------

const S = {
  wrap: {
    maxWidth: 720,
    margin: '0 auto 2rem',
    fontFamily: 'inherit',
  } as React.CSSProperties,

  title: {
    fontSize: '1.4rem',
    fontWeight: 700,
    color: '#e8f5ee',
    margin: '0 0 1rem',
  } as React.CSSProperties,

  topicCard: {
    background: 'rgba(30, 42, 58, 0.7)',
    border: '1px solid rgba(76, 217, 144, 0.35)',
    borderRadius: 14,
    overflow: 'hidden',
    marginBottom: 14,
    backdropFilter: 'blur(4px)',
  } as React.CSSProperties,

  topicHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    flexWrap: 'wrap',
    padding: '12px 16px',
    cursor: 'pointer',
    userSelect: 'none',
  } as React.CSSProperties,

  topicName: {
    fontWeight: 600,
    color: '#dff5e8',
    fontSize: '1rem',
    marginRight: 'auto',
  } as React.CSSProperties,

  chevron: {
    color: '#4cd990',
    fontSize: '0.8rem',
    transition: 'transform 0.2s',
  } as React.CSSProperties,

  lessonRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    padding: '9px 16px 9px 28px',
    borderTop: '1px solid rgba(255,255,255,0.06)',
  } as React.CSSProperties,

  lessonRowAlt: {
    background: 'rgba(255,255,255,0.03)',
  } as React.CSSProperties,

  lessonName: {
    color: '#cfe3d8',
    fontSize: '0.95rem',
    marginRight: 'auto',
  } as React.CSSProperties,

  toggleLabel: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontSize: '0.78rem',
    color: '#8fa89b',
  } as React.CSSProperties,

  empty: {
    color: '#8fa89b',
    textAlign: 'center' as const,
    padding: '2rem',
  } as React.CSSProperties,
};

// ---------- Переключатель ----------

function Toggle({
  on,
  onChange,
  ariaLabel,
}: {
  on: boolean;
  onChange: (v: boolean) => void;
  ariaLabel: string;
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

// ---------- Компонент ----------

export function LessonSettingsPanel() {
  const [groups, setGroups] = useState<TopicGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [openTopics, setOpenTopics] = useState<Set<string>>(new Set());

  async function load() {
    const { data: lessonsData } = await supabase
      .from('lessons')
      .select('id, title, topic_group');

    const { data: settingsData } = await supabase
      .from('lesson_settings')
      .select('*');

    const lessons = (lessonsData as Lesson[]) || [];
    const settingsMap = new Map<number, Setting>();
    for (const s of (settingsData as Setting[]) || []) {
      settingsMap.set(s.lesson_id, s);
    }

    const byTopic = new Map<string, LessonRow[]>();
    for (const l of lessons) {
      const topic = l.topic_group || NO_TOPIC;
      const s = settingsMap.get(l.id);
      const row: LessonRow = {
        id: l.id,
        title: l.title,
        isOpen: s ? s.is_open : true,
        isBonus: s ? s.auto_bonus : true,
      };
      const arr = byTopic.get(topic);
      if (arr) {
        arr.push(row);
      } else {
        byTopic.set(topic, [row]);
      }
    }

    const result: TopicGroup[] = [];
    for (const [topic, lessons_] of byTopic) {
      lessons_.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
      result.push({ topic, lessons: lessons_ });
    }
    result.sort((a, b) => {
      if (a.topic === NO_TOPIC) return 1;
      if (b.topic === NO_TOPIC) return -1;
      return a.topic.localeCompare(b.topic, 'ru');
    });

    setGroups(result);
    // Первую тему сразу раскрываем
    if (result.length > 0) {
      setOpenTopics(new Set([result[0].topic]));
    }
    setLoading(false);
  }

  useEffect(() => {
    // setState внутри load выполняются только после await, то есть асинхронно —
    // правило set-state-in-effect здесь срабатывает напрасно
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function saveMany(
    ids: number[],
    dbField: 'is_open' | 'auto_bonus',
    value: boolean
  ) {
    for (const id of ids) {
      const { error } = await supabase
        .from('lesson_settings')
        .upsert({ lesson_id: id, [dbField]: value }, { onConflict: 'lesson_id' });
      if (error) {
        console.warn('Не удалось сохранить настройку:', error.message);
        await load();
        return false;
      }
    }
    return true;
  }

  function updateLocal(
    topic: string,
    lessonId: number | null,
    field: 'isOpen' | 'isBonus',
    value: boolean
  ) {
    setGroups((prev) =>
      prev.map((g) =>
        g.topic === topic
          ? {
              ...g,
              lessons: g.lessons.map((l) =>
                lessonId === null || l.id === lessonId
                  ? { ...l, [field]: value }
                  : l
              ),
            }
          : g
      )
    );
  }

  async function toggleOne(
    topic: string,
    lessonId: number,
    field: 'isOpen' | 'isBonus',
    value: boolean
  ) {
    updateLocal(topic, lessonId, field, value);
    const dbField = field === 'isOpen' ? 'is_open' : 'auto_bonus';
    await saveMany([lessonId], dbField, value);
  }

  async function toggleTopic(
    group: TopicGroup,
    field: 'isOpen' | 'isBonus',
    value: boolean
  ) {
    updateLocal(group.topic, null, field, value);
    const dbField = field === 'isOpen' ? 'is_open' : 'auto_bonus';
    await saveMany(
      group.lessons.map((l) => l.id),
      dbField,
      value
    );
  }

  function toggleFold(topic: string) {
    setOpenTopics((prev) => {
      const next = new Set(prev);
      if (next.has(topic)) {
        next.delete(topic);
      } else {
        next.add(topic);
      }
      return next;
    });
  }

  if (loading) {
    return <p style={S.empty}>Загрузка уроков…</p>;
  }

  if (groups.length === 0) {
    return <p style={S.empty}>Уроки в базе пока не заведены.</p>;
  }

  return (
    <section style={S.wrap}>
      <h3 style={S.title}>Настройки уроков</h3>

      {groups.map((g) => {
        const allOpen = g.lessons.every((l) => l.isOpen);
        const allBonus = g.lessons.every((l) => l.isBonus);
        const folded = !openTopics.has(g.topic);
        return (
          <div key={g.topic} style={S.topicCard}>
            {/* Шапка темы */}
            <div
              style={S.topicHeader}
              onClick={() => toggleFold(g.topic)}
              title={folded ? 'Развернуть' : 'Свернуть'}
            >
              <span
                style={{
                  ...S.chevron,
                  transform: folded ? 'rotate(-90deg)' : 'none',
                }}
              >
                ▼
              </span>
              <span style={S.topicName}>{g.topic}</span>
              <span
                style={S.toggleLabel}
                onClick={(e) => e.stopPropagation()}
              >
                открыты
                <Toggle
                  on={allOpen}
                  onChange={(v) => toggleTopic(g, 'isOpen', v)}
                  ariaLabel={`Открыть все уроки темы ${g.topic}`}
                />
              </span>
              <span
                style={S.toggleLabel}
                onClick={(e) => e.stopPropagation()}
              >
                в рейтинг
                <Toggle
                  on={allBonus}
                  onChange={(v) => toggleTopic(g, 'isBonus', v)}
                  ariaLabel={`Включить очки в рейтинг для темы ${g.topic}`}
                />
              </span>
            </div>

            {/* Уроки темы (если тема развёрнута) */}
            {!folded &&
              g.lessons.map((l, idx) => (
                <div
                  key={l.id}
                  style={{
                    ...S.lessonRow,
                    ...(idx % 2 === 1 ? S.lessonRowAlt : {}),
                  }}
                >
                  <span style={S.lessonName}>{l.title}</span>
                  <span style={S.toggleLabel}>
                    открыт
                    <Toggle
                      on={l.isOpen}
                      onChange={(v) => toggleOne(g.topic, l.id, 'isOpen', v)}
                      ariaLabel={`Урок «${l.title}»: открыт`}
                    />
                  </span>
                  <span style={S.toggleLabel}>
                    в рейтинг
                    <Toggle
                      on={l.isBonus}
                      onChange={(v) => toggleOne(g.topic, l.id, 'isBonus', v)}
                      ariaLabel={`Урок «${l.title}»: очки в рейтинг`}
                    />
                  </span>
                </div>
              ))}
          </div>
        );
      })}
    </section>
  );
}