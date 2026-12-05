// Single responsibility: Left narrative column with checkmark feature list.
import { Check } from "lucide-react";
import type { PostureStepsData } from "../constants/posture-data";
import styles from "../styles/posture-layout.module.css";

interface PostureTextColProps {
  data: PostureStepsData;
}

export function PostureTextCol({ data }: Readonly<PostureTextColProps>) {
  return (
    <div className={styles.textCol}>
      <span className={styles.eyebrow}>{data.eyebrow}</span>
      <h2 className={styles.title}>{data.title}</h2>
      <p className={styles.desc}>{data.description}</p>
      {data.features.length > 0 && (
        <div className={styles.featureList}>
          {data.features.map((text) => (
            <div key={text} className={styles.featureRow}>
              <div className={styles.checkBadge} aria-hidden="true">
                <Check className={styles.checkIcon} strokeWidth={3} />
              </div>
              <span className={styles.featureText}>{text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
