export interface Dimensions {
  width: number;
  height: number;
}

export function calculateDimensions(
  diagonalInch: number,
  ratioStr: string,
): Dimensions {
  if (!diagonalInch || !ratioStr.includes(":")) {
    return { width: 0, height: 0 };
  }

  const [ratioX, ratioY] = ratioStr.split(":").map(Number);
  if (!ratioX || !ratioY || ratioX <= 0 || ratioY <= 0) {
    return { width: 0, height: 0 };
  }

  const diagonalMm = diagonalInch * 25.4;
  const k = diagonalMm / Math.sqrt(ratioX * ratioX + ratioY * ratioY);

  return { width: ratioX * k, height: ratioY * k };
}
