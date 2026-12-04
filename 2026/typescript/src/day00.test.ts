import {describe, expect, test} from "vitest";
import {input} from "./input";

const DAY = 0;
const EXAMPLE = "Hello Example!";

const parse = (input: string) => [0];

const part1 = (input: number[]) => 0;
const part2 = (input: number[]) => 0;

describe("Day 00", () => {
  test("part 1 - example", async () => expect(part1(parse(EXAMPLE))).toEqual(0));
  test("part 1 - real input", async () => expect(part1(parse(await input(DAY)))).toEqual(0));

  test("part 2 - example", async () => expect(part2(parse(EXAMPLE))).toEqual(0));
  test("part 2 - real input", async () => expect(part2(parse(await input(DAY)))).toEqual(0));
});
