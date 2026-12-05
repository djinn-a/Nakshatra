// Single responsibility: Interactive Explore By Topic pill bar.
import type { TopicItem } from "../constants/insights-types";
import styles from "../styles/insights-rail.module.css";

interface TopicPillBarProps {
  eyebrow: string;
  topics: readonly TopicItem[];
  selectedTopic: string;
  onSelect: (id: string) => void;
}

export function TopicPillBar({
  eyebrow,
  topics,
  selectedTopic,
  onSelect,
}: Readonly<TopicPillBarProps>) {
  return (
    <div className={styles.topicWrap}>
      <h3 className={styles.topicEyebrow}>{eyebrow}</h3>
      <div className={styles.pillRow} role="tablist" aria-label={eyebrow}>
        {topics.map((topic) => {
          const active = topic.id === selectedTopic;
          return (
            <button
              key={topic.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelect(topic.id)}
              className={active ? styles.pillActive : styles.pillIdle}
            >
              {topic.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
