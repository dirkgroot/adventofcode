import {describe, expect, test} from "vitest";
import {input} from "./input";

const EXAMPLE = "Hello Example!";

const parse = (input: string) => [...input].map(it => it.charCodeAt(0));

const part1 = (input: number[]) => input.reduce((acc, c) => acc - c, 0);
const part2 = (input: number[]) => input.reduce((acc, c) => acc + c, 0);

describe("Day 00", () => {
  test("part 1 - example", async () => expect(part1(parse(EXAMPLE))).toEqual(-1281));
  test("part 1 - real input", async () => expect(part1(parse(await input(0)))).toEqual(-1085));

  test("part 2 - example", async () => expect(part2(parse(EXAMPLE))).toEqual(1281));
  test("part 2 - real input", async () => expect(part2(parse(await input(0)))).toEqual(1085));
});
