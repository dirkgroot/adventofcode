import {describe, expect, test} from "vitest";
import {input} from "./input";

const DAY = 6;
const EXAMPLE = "7-8\n6-9,8\n1-4,6\n5-7,6,2\n9-2,4\n3-1\n8-3";

const parse = (input: string) => {
  const map = new Map(
    input.split("\n").map(line => {
      const parts = line.split("-");
      const src = Number(parts[0]);
      const dests = new Set(parts[1].split(",").map(n => Number(n)));
      return [src, dests];
    })
  );

  const allConnections = new Map(map);
  map.forEach((dests, src) => dests.forEach(dest => allConnections.getOrInsert(dest, new Set()).add(src)));
  return allConnections;
};

const part1 = (input: Map<number, Set<number>>) => findMiddle(input);

const findMiddle = (input: Map<number, Set<number>>) => {
  let processed = new Set<number>();
  let lights = new Set(input.entries().filter(([, dests]) => dests.size === 2).map(e => e[0]));

  while (lights.size > 1) {
    const connections = new Set(lights.values().flatMap(l => input.get(l)!!)).difference(processed);
    processed = processed.union(lights);
    lights = connections;
  }

  return lights.values().toArray()[0];
};

const part2 = (input: Map<number, Set<number>>, target: number, l1: [number, number], l2: [number, number], l3: [number, number]) => {
  const grid = renderGrid(input);

  const [g, _, dy, dx] = Array(4).keys()
    .flatMap(i => {
      let current = grid;
      for (let j = 0; j < i; j++) current = rotate(current);
      return [current, hflip(current), vflip(current)];
    })
    .map(grid => [grid, ...isMatch(grid, l1, l2, l3)])
    .find(([, b]) => b === true)!! as [number[][], boolean, number, number];
  const [y, x] = find(g, target)!!;

  return [y + dy, x + dx];
};

function renderGrid(input: Map<number, Set<number>>) {
  const size = Math.sqrt(input.size);
  const corner = input.entries().find(([, dests]) => dests.size === 2)!![0];
  const grid: number[][] = Array.from({length: size}, () => Array(size).fill(NaN));

  const backlog = new Set(input.keys());

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let light: number;
      if (y === 0 && x === 0)
        light = corner;
      else if ((y === 0 && x === size - 1) || (y === size - 1 && x === size - 1))
        light = input.get(grid[y][x - 1])!!.intersection(backlog).values().find(n => input.get(n)!!.size === 2)!!;
      else if (y === size - 1 && x === 0)
        light = input.get(grid[y - 1][x])!!.intersection(backlog).values().find(n => input.get(n)!!.size === 2)!!;
      else if (y === 0 || y === size - 1)
        light = input.get(grid[y][x - 1])!!.intersection(backlog).values().find(n => input.get(n)!!.size === 3)!!;
      else if (x === 0 || x === size - 1)
        light = input.get(grid[y - 1][x])!!.intersection(backlog).values().find(n => input.get(n)!!.size === 3)!!;
      else {
        const n1 = input.get(grid[y - 1][x])!!.intersection(backlog);
        const n2 = input.get(grid[y][x - 1])!!.intersection(backlog);
        const i = n1.intersection(n2);
        if (i.size !== 1) throw new Error("Unexpected intersection");
        light = i.values().toArray()[0];
      }
      grid[y][x] = light;
      backlog.delete(light);
    }
  }
  return grid;
}

const rotate = (grid: number[][]) => {
  const result: number[][] = Array.from({length: grid.length}, () => Array(grid[0].length).fill(NaN));
  let y = 0, x = 0;
  for (let sx = 0; sx < grid[0].length; sx++) {
    for (let sy = grid.length - 1; sy >= 0; sy--) {
      result[y][x] = grid[sy][sx];
      x = (x + 1) % grid[0].length;
      if (x === 0) y++;
    }
  }
  return result;
};

const hflip = (grid: number[][]) => {
  const result: number[][] = Array.from({length: grid.length}, () => Array(grid[0].length).fill(NaN));
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0].length; x++) {
      result[y][x] = grid[y][grid[0].length - 1 - x];
    }
  }
  return result;
};

const vflip = (grid: number[][]) => {
  const result: number[][] = Array.from({length: grid.length}, () => Array(grid[0].length).fill(NaN));
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0].length; x++) {
      result[y][x] = grid[grid.length - 1 - y][x];
    }
  }
  return result;
};

const isMatch = (grid: number[][], [l1_y, l1_x]: [number, number], [l2_y, l2_x]: [number, number], [l3_y, l3_x]: [number, number]): [boolean, number, number] => {
  const [y1, x1] = find(grid, 1);
  const [y2, x2] = find(grid, 2);
  const [y3, x3] = find(grid, 3);

  return [
    (l1_y - y1) === (l2_y - y2) && (l2_y - y2) === (l3_y - y3) && (l1_x - x1) === (l2_x - x2) && (l2_x - x2) === (l3_x - x3),
    l1_y - y1, l1_x - x1
  ];
};

const find = (grid: number[][], light: number) => {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === light) return [y, x];
    }
  }
  throw new Error(`Cannot find ${light}`);
};

describe("Day 06", () => {
  test("part 1 - example", async () => expect(part1(parse(EXAMPLE))).toEqual(6));
  test("part 1 - real input", async () => expect(part1(parse(await input(DAY)))).toEqual(1327));

  test("part 2 - example", async () => expect(part2(parse(EXAMPLE), 7, [11, 20], [10, 22], [12, 20])).toEqual([12, 22]));
  test("part 2 - real input", async () => expect(part2(parse(await input(DAY)), 2026, [47, 30], [29, 59], [56, 35])).toEqual([33, 54]));
});
