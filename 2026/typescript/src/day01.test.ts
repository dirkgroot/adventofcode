import {describe, expect, test} from "vitest";
import {input} from "./input";

const EXAMPLE = "57\n57\n55\n57\n76\n78\n57\n45\n43\n78\n43\n76\n43\n78\n57\n45\n57\n76\n43\n43\n76";

function occurrences(input: string) {
  const numbers = input.split("\n").map(Number);
  return new Set(numbers).values().toArray()
    .toSorted((a, b) =>
      numbers.filter(n => n === a).length - numbers.filter(n => n === b).length
    );
}

const mostCommon = (input: string) =>
  occurrences(input).slice(-3)
    .reduce((a, b) => a * b);

const leastCommon = (input: string) =>
  occurrences(input).slice(0, 3)
    .reduce((a, b) => a * b);

describe("Day 01", () => {
  test("Example", async () => {
    expect(mostCommon(EXAMPLE)).toEqual(186276);
    expect(leastCommon(EXAMPLE)).toEqual(193050);
  });

  test("Real input", async () => {
    expect(mostCommon(await input(1))).toEqual(206750750);
    expect(leastCommon(await input(1))).toEqual(25145320);
  });
});
