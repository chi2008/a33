export function roundTenth(num: number): number {
  return Math.round(num * 10) / 10;
}

export function solveCubic(a: number, b: number, c: number, d: number): number[] {
  if (a === 0) return [];

  const f = ((3 * a * c) - (b ** 2)) / (3 * a ** 2);
  const g = ((2 * b ** 3) - (9 * a * b * c) + (27 * a ** 2 * d)) / (27 * a ** 3);
  const h = (g ** 2) / 4 + (f ** 3) / 27;

  const roots: number[] = [];

  if (h > 0) {
    const R = -(g / 2) + Math.sqrt(h);
    const S = Math.cbrt(R);
    const T = -(g / 2) - Math.sqrt(h);
    const U = Math.cbrt(T);
    roots.push(roundTenth(S + U - b/(3*a)));
  } else if (f === 0 && g === 0 && h === 0) {
    const x = -Math.cbrt(d / a);
    roots.push(x, x, x);
  } else {
    const i = Math.sqrt((g ** 2)/4 - h);
    const j = Math.cbrt(i);
    const k = Math.acos(-(g/(2*i)));
    const L = -j;
    const P = -b/(3*a);
    roots.push(
      roundTenth(2*j*Math.cos(k/3) + P),
      roundTenth(L*(Math.cos(k/3) + Math.sqrt(3)*Math.sin(k/3)) + P),
      roundTenth(L*(Math.cos(k/3) - Math.sqrt(3)*Math.sin(k/3)) + P)
    );
  }
  return roots;
}

export const y = (a:number,b:number,c:number,d:number,x:number) =>
  roundTenth(a*x**3 + b*x**2 + c*x + d);

export const discriminant = (a:number,b:number,c:number,d:number) =>
  roundTenth(18*a*b*c*d - 4*b**3*d + b**2*c**2 - 4*a*c**3 - 27*a**2*d**2);

export const p = (a:number,b:number,c:number) =>
  roundTenth((3*a*c-b*b)/(3*a**2));

export const q = (a:number,b:number,c:number,d:number) =>
  roundTenth((27*a**2*d - 9*a*b*c + 2*b**3)/(27*a**3));