// Mental Math Formulas, Shortcuts, & Mnemonic Knowledge Base

export function getTableHint(row: number, col: number, operation: 'multiply' | 'add' | 'subtract' = 'multiply') {
  if (operation === 'multiply') {
    const tens = Math.floor(row / 10) * 10;
    const units = row % 10;

    if (row === 5 || col === 5) {
      return {
        tag: 'Halve & Ten Rule',
        formula: `${row} × ${col} = (${row === 5 ? col : row} ÷ 2) × 10 = ${row * col}`,
        explanation: 'Multiply by 10 and divide by 2 for instantaneous recall with zero carryover.'
      };
    }

    if (row === 9 || col === 9) {
      const other = row === 9 ? col : row;
      return {
        tag: 'Base 10 Deficit',
        formula: `${row} × ${col} = (${other} × 10) - ${other} = ${other * 10} - ${other} = ${row * col}`,
        explanation: 'Treat 9 as (10 - 1). Multiply by 10 and subtract the number once.'
      };
    }

    if (tens > 0 && units !== 0) {
      const part1 = tens * col;
      const part2 = units * col;
      return {
        tag: 'Tens Split & Merge',
        formula: `(${tens} × ${col} = ${part1}) + (${units} × ${col} = ${part2}) = ${part1 + part2}`,
        explanation: `Deconstruct ${row} into round tens (${tens}) and single unit (${units}). Sum the two elementary products.`
      };
    }

    return {
      tag: 'Direct Product',
      formula: `${row} × ${col} = ${row * col}`,
      explanation: 'Core multiplication anchor. Memorize this cell as an instantaneous reflex.'
    };
  }

  if (operation === 'add') {
    const tens = Math.floor(row / 10) * 10;
    const units = row % 10;
    return {
      tag: 'Round Base Addition',
      formula: `(${tens} + ${col}) + ${units} = ${tens + col + units}`,
      explanation: 'Jump to the nearest round ten, then add the residual digit.'
    };
  }

  // subtract
  return {
    tag: 'Complement Subtraction',
    formula: `${row} − ${col} = (${row} − 10) + ${10 - col} = ${row - col}`,
    explanation: 'Subtract to 10 base first, then add back the 10-complement.'
  };
}

export function getSquareHint(num: number) {
  if (num % 10 === 5) {
    const ten = Math.floor(num / 10);
    return {
      tag: 'Ending in 5 Law',
      formula: `${num}² = [${ten} × (${ten} + 1)] || 25 = [${ten * (ten + 1)}]25 = ${num * num}`,
      explanation: 'Multiply the ten digit by its consecutive successor and append 25.'
    };
  }

  if (num >= 40 && num <= 60) {
    const diff = num - 50;
    const prefix = 25 + diff;
    const suffix = (diff * diff).toString().padStart(2, '0');
    return {
      tag: 'Base 50 Expansion',
      formula: `${num}² = (25 + ${diff}) || (${diff})² = ${prefix}${suffix} = ${num * num}`,
      explanation: 'Compare to Base 50. Left digits = (25 + deviation). Right two digits = deviation squared.'
    };
  }

  if (num >= 20 && num <= 30) {
    const diff = num - 25;
    return {
      tag: 'Base 25 Pivot',
      formula: `${num}² = 625 + (${diff} × 50) + ${diff * diff} = ${num * num}`,
      explanation: 'Pivot around 25² (625) using algebraic expansion (25 + d)².'
    };
  }

  const tens = Math.floor(num / 10) * 10;
  const d = num % 10;
  return {
    tag: '(a + b)² Expansion',
    formula: `(${tens} + ${d})² = ${tens * tens} + 2(${tens}×${d}) + ${d * d} = ${num * num}`,
    explanation: 'Split into tens and units: a² + 2ab + b².'
  };
}

export const CUBES_DATA = Array.from({ length: 30 }, (_, i) => {
  const n = i + 1;
  const cube = n * n * n;
  return { n, cube, unit: cube % 10 };
});

export const FRACTIONS_DATA = [
  { frac: '1/2', pct: 50, str: '50%' },
  { frac: '1/3', pct: 33.33, str: '33.33%' },
  { frac: '2/3', pct: 66.67, str: '66.67%' },
  { frac: '1/4', pct: 25, str: '25%' },
  { frac: '3/4', pct: 75, str: '75%' },
  { frac: '1/5', pct: 20, str: '20%' },
  { frac: '2/5', pct: 40, str: '40%' },
  { frac: '3/5', pct: 60, str: '60%' },
  { frac: '4/5', pct: 80, str: '80%' },
  { frac: '1/6', pct: 16.67, str: '16.67%' },
  { frac: '5/6', pct: 83.33, str: '83.33%' },
  { frac: '1/7', pct: 14.29, str: '14.29%' },
  { frac: '2/7', pct: 28.57, str: '28.57%' },
  { frac: '3/7', pct: 42.86, str: '42.86%' },
  { frac: '4/7', pct: 57.14, str: '57.14%' },
  { frac: '5/7', pct: 71.43, str: '71.43%' },
  { frac: '6/7', pct: 85.71, str: '85.71%' },
  { frac: '1/8', pct: 12.5, str: '12.5%' },
  { frac: '3/8', pct: 37.5, str: '37.5%' },
  { frac: '5/8', pct: 62.5, str: '62.5%' },
  { frac: '7/8', pct: 87.5, str: '87.5%' },
  { frac: '1/9', pct: 11.11, str: '11.11%' },
  { frac: '2/9', pct: 22.22, str: '22.22%' },
  { frac: '7/9', pct: 77.78, str: '77.78%' },
  { frac: '1/10', pct: 10, str: '10%' },
  { frac: '3/10', pct: 30, str: '30%' },
  { frac: '7/10', pct: 70, str: '70%' },
  { frac: '9/10', pct: 90, str: '90%' },
  { frac: '1/11', pct: 9.09, str: '9.09%' },
  { frac: '5/11', pct: 45.45, str: '45.45%' },
  { frac: '7/11', pct: 63.64, str: '63.64%' },
  { frac: '10/11', pct: 90.91, str: '90.91%' },
  { frac: '1/12', pct: 8.33, str: '8.33%' },
  { frac: '5/12', pct: 41.67, str: '41.67%' },
  { frac: '7/12', pct: 58.33, str: '58.33%' },
  { frac: '11/12', pct: 91.67, str: '91.67%' },
  { frac: '1/13', pct: 7.69, str: '7.69%' },
  { frac: '1/14', pct: 7.14, str: '7.14%' },
  { frac: '1/15', pct: 6.67, str: '6.67%' },
  { frac: '2/15', pct: 13.33, str: '13.33%' },
  { frac: '4/15', pct: 26.67, str: '26.67%' },
  { frac: '1/16', pct: 6.25, str: '6.25%' },
  { frac: '1/17', pct: 5.88, str: '5.88%' },
  { frac: '1/18', pct: 5.56, str: '5.56%' },
  { frac: '1/19', pct: 5.26, str: '5.26%' },
  { frac: '1/20', pct: 5, str: '5%' },
  { frac: '3/20', pct: 15, str: '15%' },
  { frac: '1/24', pct: 4.17, str: '4.17%' },
  { frac: '1/25', pct: 4, str: '4%' },
  { frac: '4/25', pct: 16, str: '16%' },
  { frac: '1/30', pct: 3.33, str: '3.33%' },
];

export const OPPOSITE_PAIRS: Record<string, string> = {
  A: 'Z', B: 'Y', C: 'X', D: 'W', E: 'V', F: 'U', G: 'T',
  H: 'S', I: 'R', J: 'Q', K: 'P', L: 'O', M: 'N',
  N: 'M', O: 'L', P: 'K', Q: 'J', R: 'I', S: 'H', T: 'G',
  U: 'F', V: 'E', W: 'D', X: 'C', Y: 'B', Z: 'A'
};

export const EJOTY_ANCHORS = [
  { char: 'E', pos: 5 },
  { char: 'J', pos: 10 },
  { char: 'O', pos: 15 },
  { char: 'T', pos: 20 },
  { char: 'Y', pos: 25 },
];

export interface TrigRow {
  deg: number;
  rad: string;
  quadrant: string;
  sin: string;
  cos: string;
  tan: string;
  cot: string;
  sec: string;
  cosec: string;
}

export const TRIG_VALUES: TrigRow[] = [
  { deg: 0,   rad: '0',     quadrant: 'Axis', sin: '0',      cos: '1',      tan: '0',         cot: 'undefined', sec: '1',      cosec: 'undefined' },
  { deg: 30,  rad: 'π/6',   quadrant: 'Q1',   sin: '1/2',    cos: '√3/2',   tan: '1/√3',      cot: '√3',        sec: '2/√3',   cosec: '2' },
  { deg: 45,  rad: 'π/4',   quadrant: 'Q1',   sin: '1/√2',   cos: '1/√2',   tan: '1',         cot: '1',         sec: '√2',     cosec: '√2' },
  { deg: 60,  rad: 'π/3',   quadrant: 'Q1',   sin: '√3/2',   cos: '1/2',    tan: '√3',        cot: '1/√3',      sec: '2',      cosec: '2/√3' },
  { deg: 90,  rad: 'π/2',   quadrant: 'Axis', sin: '1',      cos: '0',      tan: 'undefined', cot: '0',         sec: 'undefined', cosec: '1' },
  { deg: 120, rad: '2π/3',  quadrant: 'Q2',   sin: '√3/2',   cos: '-1/2',   tan: '-√3',       cot: '-1/√3',     sec: '-2',     cosec: '2/√3' },
  { deg: 135, rad: '3π/4',  quadrant: 'Q2',   sin: '1/√2',   cos: '-1/√2',  tan: '-1',        cot: '-1',        sec: '-√2',    cosec: '√2' },
  { deg: 150, rad: '5π/6',  quadrant: 'Q2',   sin: '1/2',    cos: '-√3/2',  tan: '-1/√3',     cot: '-√3',       sec: '-2/√3',  cosec: '2' },
  { deg: 180, rad: 'π',     quadrant: 'Axis', sin: '0',      cos: '-1',     tan: '0',         cot: 'undefined', sec: '-1',     cosec: 'undefined' },
  { deg: 210, rad: '7π/6',  quadrant: 'Q3',   sin: '-1/2',   cos: '-√3/2',  tan: '1/√3',      cot: '√3',        sec: '-2/√3',  cosec: '-2' },
  { deg: 225, rad: '5π/4',  quadrant: 'Q3',   sin: '-1/√2',  cos: '-1/√2',  tan: '1',         cot: '1',         sec: '-√2',    cosec: '-√2' },
  { deg: 240, rad: '4π/3',  quadrant: 'Q3',   sin: '-√3/2',  cos: '-1/2',   tan: '√3',        cot: '1/√3',      sec: '-2',     cosec: '-2/√3' },
  { deg: 270, rad: '3π/2',  quadrant: 'Axis', sin: '-1',     cos: '0',      tan: 'undefined', cot: '0',         sec: 'undefined', cosec: '-1' },
  { deg: 300, rad: '5π/3',  quadrant: 'Q4',   sin: '-√3/2',  cos: '1/2',    tan: '-√3',       cot: '-1/√3',     sec: '2',      cosec: '-2/√3' },
  { deg: 315, rad: '7π/4',  quadrant: 'Q4',   sin: '-1/√2',  cos: '1/√2',   tan: '-1',        cot: '-1',        sec: '√2',     cosec: '-√2' },
  { deg: 330, rad: '11π/6', quadrant: 'Q4',   sin: '-1/2',   cos: '√3/2',   tan: '-1/√3',     cot: '-√3',       sec: '2/√3',   cosec: '-2' },
  { deg: 360, rad: '2π',    quadrant: 'Axis', sin: '0',      cos: '1',      tan: '0',         cot: 'undefined', sec: '1',      cosec: 'undefined' },
];

export interface MensurationFormulaItem {
  shape: string;
  metric: string;
  answer: string;
  distractors: string[];
  hint: string;
}

export const MENSURATION_FORMULAS: MensurationFormulaItem[] = [
  { shape: 'Cube (side a)', metric: 'Volume (V)', answer: 'a³', distractors: ['6a²', '4a²', 'a²√3'], hint: 'Cube volume is side × side × side = a³.' },
  { shape: 'Cube (side a)', metric: 'Lateral Surface Area (LSA)', answer: '4a²', distractors: ['6a²', 'a³', '2a²'], hint: 'LSA covers 4 vertical square faces = 4a².' },
  { shape: 'Cube (side a)', metric: 'Total Surface Area (TSA)', answer: '6a²', distractors: ['4a²', 'a³', '12a'], hint: 'TSA covers all 6 square faces = 6a².' },
  { shape: 'Cube (side a)', metric: 'Longest Diagonal (d)', answer: 'a√3', distractors: ['a√2', '3a', '2a√3'], hint: '3D space diagonal = √(a² + a² + a²) = a√3.' },

  { shape: 'Cuboid (l, b, h)', metric: 'Volume (V)', answer: 'l × b × h', distractors: ['2(lb + bh + lh)', '2h(l + b)', '√(l² + b² + h²)'], hint: 'Volume = Base Area (l×b) × Height (h).' },
  { shape: 'Cuboid (l, b, h)', metric: 'LSA (4 Walls)', answer: '2h(l + b)', distractors: ['2(lb + bh + lh)', 'l × b × h', 'h(l + b)'], hint: 'Area of 4 walls = Perimeter of base × height = 2h(l + b).' },
  { shape: 'Cuboid (l, b, h)', metric: 'Total Surface Area (TSA)', answer: '2(lb + bh + lh)', distractors: ['2h(l + b)', 'lb + bh + lh', 'l × b × h'], hint: 'Sum of 6 rectangular faces = 2(lb + bh + lh).' },
  { shape: 'Cuboid (l, b, h)', metric: 'Diagonal (d)', answer: '√(l² + b² + h²)', distractors: ['l + b + h', '√(l² + b²)', '2(l + b + h)'], hint: '3D Pythagoras across length, breadth, and height.' },

  { shape: 'Right Circular Cylinder (r, h)', metric: 'Volume (V)', answer: 'πr²h', distractors: ['2πrh', '⅓ πr²h', '2πr(r + h)'], hint: 'Base circle area (πr²) × height (h).' },
  { shape: 'Right Circular Cylinder (r, h)', metric: 'Curved Surface Area (CSA)', answer: '2πrh', distractors: ['πr²h', '2πr(r + h)', 'πrl'], hint: 'Circumference (2πr) × height (h).' },
  { shape: 'Right Circular Cylinder (r, h)', metric: 'Total Surface Area (TSA)', answer: '2πr(r + h)', distractors: ['2πrh', 'πr(r + h)', 'πr²h'], hint: 'CSA (2πrh) + 2 circular bases (2πr²) = 2πr(r + h).' },

  { shape: 'Right Circular Cone (r, h, l)', metric: 'Slant Height (l)', answer: '√(r² + h²)', distractors: ['√(h² − r²)', 'r + h', '⅓ √(r² + h²)'], hint: 'Right triangle with legs r and h gives hypotenuse l = √(r² + h²).' },
  { shape: 'Right Circular Cone (r, h, l)', metric: 'Volume (V)', answer: '⅓ πr²h', distractors: ['πr²h', '⅔ πr²h', '⅓ πr²l'], hint: 'Cone volume is exactly ⅓ of a cylinder of the same base and height.' },
  { shape: 'Right Circular Cone (r, h, l)', metric: 'Curved Surface Area (CSA)', answer: 'πrl', distractors: ['πrh', '2πrl', 'πr(l + r)'], hint: 'Curved surface area uses slant height l: πrl.' },
  { shape: 'Right Circular Cone (r, h, l)', metric: 'Total Surface Area (TSA)', answer: 'πr(l + r)', distractors: ['πrl', '2πr(l + r)', 'πr(h + r)'], hint: 'CSA (πrl) + circular base (πr²) = πr(l + r).' },

  { shape: 'Sphere (radius r)', metric: 'Volume (V)', answer: '4/3 πr³', distractors: ['2/3 πr³', '4πr²', '⅓ πr³'], hint: 'Sphere volume = 4/3 πr³.' },
  { shape: 'Sphere (radius r)', metric: 'Surface Area (SA)', answer: '4πr²', distractors: ['3πr²', '2πr²', '4/3 πr³'], hint: 'Sphere surface area equals 4 great circles = 4πr².' },

  { shape: 'Solid Hemisphere (radius r)', metric: 'Volume (V)', answer: '2/3 πr³', distractors: ['4/3 πr³', '3πr²', '⅓ πr³'], hint: 'Half of a sphere = 2/3 πr³.' },
  { shape: 'Solid Hemisphere (radius r)', metric: 'Curved Surface Area (CSA)', answer: '2πr²', distractors: ['3πr²', '4πr²', '2/3 πr³'], hint: 'Curved dome alone is half of sphere SA = 2πr².' },
  { shape: 'Solid Hemisphere (radius r)', metric: 'Total Surface Area (TSA)', answer: '3πr²', distractors: ['2πr²', '4πr²', '2/3 πr³'], hint: 'CSA (2πr²) + flat circular base (πr²) = 3πr²!' },

  { shape: 'Frustum of a Cone (R, r, h, l)', metric: 'Slant Height (l)', answer: '√(h² + (R − r)²)', distractors: ['√(h² + (R + r)²)', '√(h² + R² + r²)', 'h + R − r'], hint: 'Drop vertical height h between radii difference (R − r).' },
  { shape: 'Frustum of a Cone (R, r, h, l)', metric: 'Volume (V)', answer: '⅓ πh(R² + r² + Rr)', distractors: ['⅓ πh(R² − r²)', 'πh(R² + r² + Rr)', '⅓ πl(R² + r² + Rr)'], hint: 'Factor (R² + r² + Rr) multiplied by ⅓ πh.' },
  { shape: 'Frustum of a Cone (R, r, h, l)', metric: 'Curved Surface Area (CSA)', answer: 'πl(R + r)', distractors: ['πl(R − r)', '2πl(R + r)', 'πh(R + r)'], hint: 'Average circumference π(R + r) × slant height l.' },
  { shape: 'Frustum of a Cone (R, r, h, l)', metric: 'Total Surface Area (TSA)', answer: 'πl(R + r) + πR² + πr²', distractors: ['πl(R + r) + π(R − r)²', 'πl(R + r)', '2π(R² + r²)'], hint: 'CSA + Top circle (πr²) + Bottom circle (πR²).' },
];

export interface AlgebraIdentityItem {
  lhs: string;
  rhs: string;
  distractors: string[];
  hint: string;
}

export const ALGEBRA_IDENTITIES: AlgebraIdentityItem[] = [
  { lhs: '(a + b)²', rhs: 'a² + b² + 2ab', distractors: ['a² + b² − 2ab', 'a² − b² + 2ab', 'a² + b² + ab'], hint: 'Square each term and add twice their product.' },
  { lhs: '(a − b)²', rhs: 'a² + b² − 2ab', distractors: ['a² − b² − 2ab', 'a² + b² + 2ab', 'a² + b² − ab'], hint: 'Both squared terms stay positive; only the middle 2ab is negative.' },
  { lhs: 'a² − b²', rhs: '(a + b)(a − b)', distractors: ['(a − b)² + 2ab', '(a + b)² − 2ab', '(a − b)(a² + b²)'], hint: 'Difference of squares factors into sum × difference.' },
  { lhs: 'a³ + b³ (sum form)', rhs: '(a + b)(a² − ab + b²)', distractors: ['(a + b)(a² + ab + b²)', '(a − b)(a² + ab + b²)', '(a + b)³ − 3ab'], hint: 'Same sign (+) first, opposite sign (−ab) inside the quadratic.' },
  { lhs: 'a³ − b³ (diff form)', rhs: '(a − b)(a² + ab + b²)', distractors: ['(a − b)(a² − ab + b²)', '(a + b)(a² − ab + b²)', '(a − b)³ + 3ab'], hint: 'Same sign (−) first, all positive (+ab) inside the quadratic.' },
  { lhs: '2(a² + b²)', rhs: '(a + b)² + (a − b)²', distractors: ['(a + b)² − (a − b)²', '4ab', '(a + b)(a − b)'], hint: 'Adding (a+b)² and (a−b)² cancels +2ab and −2ab.' },
  { lhs: '(a + b)² − (a − b)²', rhs: '4ab', distractors: ['2(a² + b²)', '2ab', 'a² − b²'], hint: 'Subtracting cancels a² + b², leaving 2ab − (−2ab) = 4ab.' },
  { lhs: '(a − b)² in terms of (a + b)²', rhs: '(a + b)² − 4ab', distractors: ['(a + b)² − 2ab', '(a + b)² + 4ab', '4ab − (a + b)²'], hint: 'Bridge from (a+b)² to (a−b)² by subtracting 4ab.' },
  { lhs: '(a + b)² in terms of (a − b)²', rhs: '(a − b)² + 4ab', distractors: ['(a − b)² + 2ab', '(a − b)² − 4ab', '2(a² + b²)'], hint: 'Bridge from (a−b)² to (a+b)² by adding 4ab.' },
  { lhs: 'a⁴ − b⁴', rhs: '(a + b)(a − b)(a² + b²)', distractors: ['(a² − b²)²', '(a + b)²(a − b)²', '(a² + ab + b²)(a² − ab + b²)'], hint: 'Split twice: (a² + b²)(a² − b²) = (a² + b²)(a + b)(a − b).' },
  { lhs: 'a⁴ + b⁴', rhs: '[(a + b)² − 2ab]² − 2(ab)²', distractors: ['[(a + b)² + 2ab]² − 2(ab)²', '(a² + b²)² − 4a²b²', '(a + b)⁴ − 2a²b²'], hint: 'Use a⁴ + b⁴ = (a² + b²)² − 2(ab)², replacing a² + b² with (a + b)² − 2ab.' },
  { lhs: '(a + b + c)²', rhs: 'a² + b² + c² + 2ab + 2bc + 2ca', distractors: ['a² + b² + c² + ab + bc + ca', 'a² + b² + c² + 2ab − 2bc − 2ca', 'a³ + b³ + c³ − 3abc'], hint: 'Sum of squares + twice all 3 pairwise products.' },
  { lhs: '(a + b − c)²', rhs: 'a² + b² + c² + 2ab − 2bc − 2ca', distractors: ['a² + b² − c² + 2ab − 2bc − 2ca', 'a² + b² + c² − 2ab + 2bc − 2ca', 'a² + b² + c² + 2ab + 2bc − 2ca'], hint: 'Terms involving −c (2bc and 2ca) become negative; c² stays positive.' },
  { lhs: 'a³ + b³ + c³ − 3abc', rhs: '(a + b + c)(a² + b² + c² − ab − bc − ca)', distractors: ['(a + b + c)(a² + b² + c² + ab + bc + ca)', '(a + b + c)(a² + b² + c² − 2ab − 2bc − 2ca)', '3abc(a + b + c)'], hint: 'Essential SSC/algebra identity; vanishes whenever a + b + c = 0.' },
  { lhs: 'If a + b + c = 0, then a³ + b³ + c³ =', rhs: '3abc', distractors: ['0', '−3abc', 'abc'], hint: 'Put (a + b + c) = 0 into a³ + b³ + c³ − 3abc = 0.' },
  { lhs: 'a⁴ + a²b² + b⁴', rhs: '(a² + ab + b²)(a² − ab + b²)', distractors: ['(a² + b²)²', '(a + b)²(a − b)²', '(a² + 2ab + b²)(a² − 2ab + b²)'], hint: 'Add & subtract a²b²: (a² + b²)² − (ab)².' },
  { lhs: 'a⁴ + a² + 1', rhs: '(a² + a + 1)(a² − a + 1)', distractors: ['(a² + 1)² − a', '(a + 1)²(a − 1)²', '(a² + a − 1)(a² − a − 1)'], hint: 'Put b = 1 in a⁴ + a²b² + b⁴.' },
  { lhs: 'a⁸ − b⁸', rhs: '(a⁴ + b⁴)(a² + b²)(a + b)(a − b)', distractors: ['(a⁴ − b⁴)²', '(a² + b²)²(a + b)(a − b)', '(a⁴ + b⁴)(a² − b²)²'], hint: 'Repeated difference of squares down to (a + b)(a − b).' },
];
