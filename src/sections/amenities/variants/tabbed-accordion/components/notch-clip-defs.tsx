// Single responsibility: Inline useId()-scoped Figma Vector 3 ticket-notch SVG clipPath definitions.

import type { NotchClipIds } from "../types";

const DESKTOP_NOTCH_PATH =
  "M0.9825 0.4486L0.9561 0.4672C0.9317 0.4845 0.933 0.5117 0.959 0.5279L0.9796 0.5407C0.9926 0.5488 1 0.5601 1 0.572V0.9572C1 0.9808 0.9713 1 0.9359 1H0.0641C0.0287 1 0 0.9808 0 0.9572V0.5678C0 0.5584 0.0045 0.5494 0.0129 0.542L0.0347 0.5227C0.0511 0.5082 0.052 0.4884 0.0369 0.4732L0.0107 0.447C0.0037 0.4399 0 0.4317 0 0.4233V0.0428C0 0.0192 0.0287 0 0.0641 0H0.9359C0.9713 0 1 0.0192 1 0.0428V0.4192C1 0.4301 0.9937 0.4406 0.9825 0.4486Z";

const MOBILE_NOTCH_PATH =
  "M0.5541 0.9863L0.5231 0.9424C0.5095 0.9231 0.4937 0.9244 0.4803 0.9457L0.4571 0.983C0.4502 0.9942 0.4425 1 0.4347 1H0.0482C0.0216 1 0 0.9343 0 0.8532V0.1468C0 0.0657 0.0216 0 0.0482 0H0.4379C0.4436 0 0.4493 0.0031 0.4547 0.0092L0.4857 0.0443C0.4959 0.0558 0.5071 0.0565 0.5175 0.0461L0.5565 0.0072C0.5613 0.0024 0.5664 0 0.5715 0H0.9518C0.9784 0 1 0.0657 1 0.1468V0.8532C1 0.9343 0.9784 1 0.9518 1H0.5744C0.5674 1 0.5605 0.9953 0.5541 0.9863Z";

export function NotchClipDefs({ desktopId, mobileId }: Readonly<NotchClipIds>) {
  return (
    <svg width="0" height="0" aria-hidden="true" className="absolute pointer-events-none">
      <defs>
        <clipPath id={desktopId} clipPathUnits="objectBoundingBox">
          <path d={DESKTOP_NOTCH_PATH} />
        </clipPath>
        <clipPath id={mobileId} clipPathUnits="objectBoundingBox">
          <path d={MOBILE_NOTCH_PATH} />
        </clipPath>
      </defs>
    </svg>
  );
}
