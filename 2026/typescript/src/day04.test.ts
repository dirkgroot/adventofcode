import {describe, expect, test} from "vitest";
import {input} from "./input";

const DAY = 4;
const EXAMPLE1 = "rgbrgbrgbr\n?rv\no??v???y\n??bg?v??\n??b?????\n???";
const EXAMPLE2 = "rro??\n?g\n?g???\n??r?????\n??g?\n??\nyy?v?o\n???v\nb?g??\n?y??v?or\n????r?o\n??\n?????\n?r??v?r";

const parse = (input: string) => input.split("\n");

const part1 = (input: string[]) =>
  input
    .map((barcode) => smallestRepeatingPatternLength(barcode))
    .reduce((acc, curr) => acc + curr);

const part2 = (input: string[]) =>
  part1([input.reduce((acc, curr) => acc + curr)]);

const smallestRepeatingPatternLength = (barcode: string) => {
  for (let length = 1; length <= barcode.length; length++) {
    const pattern = barcode.substring(0, length);
    if (isMatchWithWildcard(barcode, pattern)) return length;
  }
  throw "No pattern match";
};

const isMatchWithWildcard = (barcode: string, pattern: string) => {
  let p = 0;
  for (let b = 0; b < barcode.length; b++) {
    if (barcode[b] !== pattern[p] && barcode[b] !== "?" && pattern[p] !== "?")
      return false;
    if (barcode[b] !== "?" && pattern[p] === "?")
      pattern = pattern.substring(0, p) + barcode[b] + pattern.substring(p + 1);
    p = (p + 1) % pattern.length;
  }
  return true;
};

describe("Day 04", () => {
  test("part 1 - example", async () => expect(part1(parse(EXAMPLE1))).toEqual(16));
  test("part 1 - real input", async () => expect(part1(parse(await input(DAY)))).toEqual(8148));

  test("part 2 - example", async () => expect(part2(parse(EXAMPLE2))).toEqual(16));
  test("part 2 - real input", async () => expect(part2(parse(await input(DAY)))).toEqual(1705));
});
