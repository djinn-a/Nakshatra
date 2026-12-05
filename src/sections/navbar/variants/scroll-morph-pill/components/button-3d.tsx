"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import styles from "../styles/button-3d.module.css";

interface Button3DProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly fullWidth?: boolean;
  readonly onClick?: () => void;
}

export function Button3D({ href, children, fullWidth = false, onClick }: Button3DProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <Link
      href={href || "/contact"}
      onClick={onClick}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      onPointerCancel={() => setPressed(false)}
      data-pressed={pressed}
      className={`${styles.root} ${fullWidth ? styles.full : ""}`}
    >
      <span className={styles.wrap}>
        <span aria-hidden="true" className={styles.edge} />
        <span className={styles.face}>{children}</span>
      </span>
    </Link>
  );
}
