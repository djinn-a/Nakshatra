"use client";
// Single responsibility: Interactive topic reordering (stable sort) & mobile snap-carousel loop.
import { useRef, useState } from "react";
import { ArrowRightCircle } from "lucide-react";
import type { InsightCardItem, TopicItem } from "../constants/insights-types";
import styles from "../styles/insights-rail.module.css";
import { InsightGridCard } from "./insight-grid-card";
import { TopicPillBar } from "./topic-pill-bar";

interface InsightsInteractiveProps {
  topicEyebrow: string;
  topics: readonly TopicItem[];
  cards: readonly InsightCardItem[];
}

export function InsightsInteractive({ topicEyebrow, topics, cards }: Readonly<InsightsInteractiveProps>) {
  const [selectedTopic, setSelectedTopic] = useState("all");
  const scrollRef = useRef<HTMLDivElement>(null);

  const orderedCards =
    selectedTopic === "all"
      ? cards
      : [...cards.filter((c) => c.topic === selectedTopic), ...cards.filter((c) => c.topic !== selectedTopic)];

  const handleScrollRight = () => {
    const el = scrollRef.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 10;
    el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + 252, behavior: "smooth" });
  };

  return (
    <div className={styles.interactive}>
      <TopicPillBar eyebrow={topicEyebrow} topics={topics} selectedTopic={selectedTopic} onSelect={setSelectedTopic} />
      <div className={styles.railShell}>
        <div ref={scrollRef} className={styles.cardsTrack}>
          {orderedCards.map((card) => (
            <div key={card.id} className={styles.cardSlot}>
              <InsightGridCard {...card} />
            </div>
          ))}
        </div>
        <button type="button" onClick={handleScrollRight} className={styles.nextBtn} aria-label="Scroll right or loop back">
          <ArrowRightCircle size={28} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );
}
