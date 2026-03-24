export function roundTenth(num: number): number {
  return Math.round(num * 10) / 10;
}
export function solveCubic(a: number, b: number, c: number, d: number): number[] {
  if (a === 0) return [];

  const f = (3 * a * c - b ** 2) / (3 * a ** 2);
  const g = (2 * b ** 3 - 9 * a * b * c + 27 * a ** 2 * d) / (27 * a ** 3);
  const h = g ** 2 / 4 + f ** 3 / 27;

  const roots: number[] = [];
  const P = -b / (3 * a);
  const EPSILON = 1e-10; 

  if (h > EPSILON) {
    const R = -(g / 2) + Math.sqrt(h);
    const S = Math.cbrt(R);
    const T = -(g / 2) - Math.sqrt(h);
    const U = Math.cbrt(T);
    roots.push(roundTenth(S + U + P));
  } else if (Math.abs(h) <= EPSILON) {
    const common = Math.cbrt(-g / 2);
    roots.push(roundTenth(2 * common + P));
    roots.push(roundTenth(-common + P));
  } else {
    const i = Math.sqrt(g ** 2 / 4 - h);
    const j = Math.cbrt(i);
    const k = Math.acos(-(g / (2 * i)));

    for (let m = 0; m < 3; m++) {
      const angle = (k + 2 * m * Math.PI) / 3;
      roots.push(roundTenth(2 * j * Math.cos(angle) + P));
    }
  }

  return [...new Set(roots)];
}

export const y = (a:number,b:number,c:number,d:number,x:number) =>
  roundTenth(a*x**3 + b*x**2 + c*x + d);

export const discriminant = (a:number,b:number,c:number,d:number) =>
  roundTenth(18*a*b*c*d - 4*b**3*d + b**2*c**2 - 4*a*c**3 - 27*a**2*d**2);

export const p = (a:number,b:number,c:number) =>
  roundTenth((3*a*c-b*b)/(3*a**2));

export const q = (a:number,b:number,c:number,d:number) =>
  roundTenth((27*a**2*d - 9*a*b*c + 2*b**3)/(27*a**3));