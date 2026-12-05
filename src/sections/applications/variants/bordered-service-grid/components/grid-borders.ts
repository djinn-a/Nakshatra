import borderStyles from "../styles/help-borders.module.css";

export function getGridBorderClasses(index: number, total: number): string {
  const isMdRight = (index + 1) % 2 === 0;
  const isLgRight = (index + 1) % 3 === 0;
  const isXlRight = (index + 1) % 4 === 0;
  const isMdBottom = Math.floor(index / 2) === Math.ceil(total / 2) - 1;
  const isLgBottom = Math.floor(index / 3) === Math.ceil(total / 3) - 1;
  const isXlBottom = Math.floor(index / 4) === Math.ceil(total / 4) - 1;

  return [
    isMdRight ? borderStyles.mdR0 : borderStyles.mdR2,
    isLgRight ? borderStyles.lgR0 : borderStyles.lgR2,
    isXlRight ? borderStyles.xlR0 : borderStyles.xlR2,
    isMdBottom ? borderStyles.mdB0 : borderStyles.mdB2,
    isLgBottom ? borderStyles.lgB0 : borderStyles.lgB2,
    isXlBottom ? borderStyles.xlB0 : borderStyles.xlB2,
  ].join(" ");
}
