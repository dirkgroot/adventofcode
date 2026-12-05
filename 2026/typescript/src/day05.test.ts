import {describe, expect, test} from "vitest";
import {input} from "./input";

const DAY = 5;
const EXAMPLE = "[9] [*9] [/2] [1->9] [oct] [bksp]";

type Button =
  | { action: "[A]", value: number }
  | { action: "[*A]", value: number }
  | { action: "[/A]", value: number }
  | { action: "[A->B]", a: number, b: number }
  | { action: "[oct]" }
  | { action: "[bksp]" }

const parse = (input: string) => input.split(" ")
  .map((button) => {
    if (button === "[oct]") return {action: "[oct]"};
    else if (button === "[bksp]") return {action: "[bksp]"};
    else if (button.includes("*")) return {action: "[*A]", value: Number(button.substring(2, button.length - 1))};
    else if (button.includes("/")) return {action: "[/A]", value: Number(button.substring(2, button.length - 1))};
    else if (button.includes("->")) {
      const arrowIndex = button.indexOf("-");
      return {
        action: "[A->B]",
        a: Number(button.substring(1, arrowIndex)),
        b: Number(button.substring(arrowIndex + 2, button.length - 1))
      };
    } else return {action: "[A]", value: Number(button.substring(1, button.length - 1))};
  }) as Button[];

const part1 = (buttons: Button[]) => sumOfUniqueValues(buttons, 3);
const part2 = (buttons: Button[]) => sumOfUniqueValues(buttons);

const sumOfUniqueValues = (buttons: Button[], maxPresses: number = Infinity) => {
  let presses = 0;
  let allUniqueValues = new Set<number>();
  let startValues = new Set<number>([0]);

  while (presses < maxPresses) {
    const pressResults = startValues.values().flatMap((currentValue) =>
      buttons.map((button) => {
        switch (button.action) {
          case "[A]":
            return currentValue * 10 + button.value;
          case "[*A]":
            return currentValue * button.value;
          case "[/A]":
            return Math.floor(currentValue / button.value);
          case "[A->B]":
            return Number(currentValue.toString().replaceAll(`${button.a}`, `${button.b}`));
          case "[oct]":
            return Number(currentValue.toString(8));
          case "[bksp]":
            const s = currentValue.toString();
            return Number(s.substring(0, s.length - 1));
        }
      }).filter((n) => n <= 9999));
    startValues = new Set<number>(pressResults).difference(allUniqueValues);
    if (startValues.size === 0) break;
    allUniqueValues = allUniqueValues.union(startValues);
    presses++;
  }

  return allUniqueValues.values().reduce((a, b) => a + b);
};

describe("Day 05", () => {
  test("part 1 - example", async () => expect(part1(parse(EXAMPLE))).toEqual(4268));
  test("part 1 - real input", async () => expect(part1(parse(await input(DAY)))).toEqual(20445));

  test("part 2 - example", async () => expect(part2(parse(EXAMPLE))).toEqual(35332647));
  test("part 2 - real input", async () => expect(part2(parse(await input(DAY)))).toEqual(40091834));
});
