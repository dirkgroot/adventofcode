import {describe, expect, test} from "vitest";
import {input} from "./input";

const EXAMPLE = "57\n57\n55\n57\n76\n78\n57\n45\n43\n78\n43\n76\n43\n78\n57\n45\n57\n76\n43\n43\n76";

const parse = (input: string) => input.split("\n").map(Number);

const part1 = (input: number[]) => product(distinctByFrequency(input).slice(-3));
const part2 = (input: number[]) => product(distinctByFrequency(input).slice(0, 3));

const product = (input: number[]) => input.reduce((acc, it) => acc * it, 1);
const distinctByFrequency = (input: number[]) => distinct(input).toSorted((a, b) => count(input, a) - count(input, b));
const distinct = (input: number[]) => [...new Set(input)];
const count = (input: number[], n: number) => input.filter(it => it === n).length;

describe("Day 01", () => {
  test("part 1 - example", async () => expect(part1(parse(EXAMPLE))).toEqual(186276));
  test("part 1 - real input", async () => expect(part1(parse(await input(1)))).toEqual(206750750));

  test("part 2 - example", async () => expect(part2(parse(EXAMPLE))).toEqual(193050));
  test("part 2 - real input", async () => expect(part2(parse(await input(1)))).toEqual(25145320));
});
