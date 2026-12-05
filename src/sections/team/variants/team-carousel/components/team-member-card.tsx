"use client";

// Single responsibility: Expandable frosted-glass portrait card (tap <768px, hover >=768px).
import { useState } from "react";
import type { TeamMemberItem } from "../../../schema";
import cardStyles from "../styles/team-member-card.module.css";

interface TeamMemberCardProps {
  member: TeamMemberItem;
  slotClassName: string;
}

export function TeamMemberCard({ member, slotClassName }: Readonly<TeamMemberCardProps>) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) setIsExpanded((prev) => !prev);
  };
  const handleHover = (next: boolean) => {
    if (typeof window !== "undefined" && window.innerWidth >= 768) setIsExpanded(next);
  };

  return (
    <article
      onClick={handleClick}
      onMouseEnter={() => handleHover(true)}
      onMouseLeave={() => handleHover(false)}
      className={`${cardStyles.card} ${slotClassName}`}
    >
      <img
        src={member.imageSrc}
        alt={member.name}
        className={`${cardStyles.image} ${isExpanded ? cardStyles.imageExpanded : ""}`}
      />
      <div className={cardStyles.glassPanel}>
        <h3 className={cardStyles.name}>{member.name}</h3>
        <p className={cardStyles.role}>{member.role}</p>
        <div className={`${cardStyles.descGrid} ${isExpanded ? cardStyles.descGridExpanded : ""}`}>
          <div className={cardStyles.descInner}>
            <p className={`${cardStyles.descText} ${isExpanded ? cardStyles.descTextExpanded : ""}`}>
              {member.description}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
