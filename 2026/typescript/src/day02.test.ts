import {describe, expect, test} from "vitest";
import {input} from "./input";

const PATTERN = "roygbv";

const parse = (input: string) => [...input];

const part1 = (program: string[]) => {
  let position = 0;
  let distance = 0;

  for (const destination of program) {
    const travelled = distanceTo(position, destination);
    distance += travelled;
    position = (position + travelled) % PATTERN.length;
  }

  return distance;
};

const part2 = (program: string[]) => {
  let position = 0;
  let distance = 0;

  while (program.length > 0) {
    const [instruction, travelled] = program
      .map((color) => [color, distanceTo(position, color)] as [string, number])
      .toSorted(([, a], [, b]) => b - a)[0];
    distance += travelled;
    position = (position + travelled) % PATTERN.length;
    const i = program.indexOf(instruction);
    program.splice(i, 1);
  }

  return distance;
};

function distanceTo(from: number, to: string) {
  let travelled = 0;
  let position = from;
  while (PATTERN[position] !== to || travelled === 0) {
    position = (position + 1) % PATTERN.length;
    travelled++;
  }
  return travelled;
}

describe("Day 02", () => {
  test("part 1 - examples", async () => {
    expect(part1(parse("obbvb"))).toEqual(16);
    expect(part1(parse("roygbv"))).toEqual(11);
    expect(part1(parse("vbgyor"))).toEqual(30);
    expect(part1(parse("vvvvvv"))).toEqual(35);
  });

  test("part 1 - real input", async () => expect(part1(parse(await input(2)))).toEqual(3716));

  test("part 2 - examples", async () => {
    expect(part2(parse("rybryb"))).toEqual(32);
    expect(part2(parse("vrvbvg"))).toEqual(33);
    expect(part2(parse("groovyyoyo"))).toEqual(55);
    expect(part2(parse("roygbvroygbvroygbv"))).toEqual(103);
  });

  test("part 2 - real input", async () => expect(part2(parse(await input(2)))).toEqual(6217));
});
