import {describe, expect, test} from "vitest";
import {input} from "./input";

const DAY = 3;

const parse = (input: string) => input.split("\n");

const part1 = (input: string[]) => countSquares(input, false);
const part2 = (input: string[]) => countSquares(input, true);

function countSquares(input: string[], rotations: boolean) {
  const maxSize = input.length;
  let squares = 0;

  for (let size = 2; size <= maxSize; size++) {
    const candidates = createSquares(size, rotations ? size - 1 : 1);
    for (let y = 0; y <= maxSize - size; y++) {
      for (let x = 0; x <= maxSize - size; x++) {
        squares += candidates
          .filter(([[y1, x1], [y2, x2], [y3, x3], [y4, x4]]) =>
            input[y1 + y][x1 + x] === "#" &&
            input[y2 + y][x2 + x] === "#" &&
            input[y3 + y][x3 + x] === "#" &&
            input[y4 + y][x4 + x] === "#"
          )
          .length;
      }
    }
  }
  return squares;
}

const createSquares = (size: number, rotations: number) => {
  const result: number[][][] = [];
  const start = [[0, 0], [0, size - 1], [size - 1, size - 1], [size - 1, 0]];
  const [[y1, x1], [y2, x2], [y3, x3], [y4, x4]] = start;

  for (let i = 0; i < rotations; i++) {
    result.push([[y1, x1 + i], [y2 + i, x2], [y3, x3 - i], [y4 - i, x4]]);
  }

  return result;
};

describe(`Day 03`, () => {
  test("part 1 - examples", async () => {
    const ONE_SQUARE = [
      "#...#\n.....\n.....\n.....\n#...#",
      ".#..#\n.....\n.....\n.#..#\n.....",
      ".....\n.....\n.##..\n.##..\n.....",
      "#.###\n.##.#\n##.##\n.#.#.\n.##.#"
    ];
    const TWO_SQUARES = [
      "#..#\n.##.\n.##.\n#..#",
      "#...#\n.....\n..#.#\n.....\n#.#.#",
      "#...#..\n.......\n..#...#\n.......\n#...#..\n.......\n..#...#",
      ".##..\n.##.#\n.....\n#.##.\n..##."
    ];
    const FIVE_SQUARES = [
      "#.#.#\n.....\n#.#.#\n.....\n#.#.#"
    ];
    const THIRTY_SQUARES = [
      "#####\n#####\n#####\n#####\n#####"
    ];

    ONE_SQUARE.forEach((map) => expect(part1(parse(map))).toEqual(1));
    TWO_SQUARES.forEach((map) => expect(part1(parse(map))).toEqual(2));
    FIVE_SQUARES.forEach((map) => expect(part1(parse(map))).toEqual(5));
    THIRTY_SQUARES.forEach((map) => expect(part1(parse(map))).toEqual(30));
  });

  test("part 1 - real input", async () => expect(part1(parse(await input(DAY)))).toEqual(418));

  test("part 2 - examples", async () => {
    expect(part2(parse(".#...\n....#\n.....\n#....\n...#."))).toEqual(1);
    expect(part2(parse("#######\n#######\n#######\n#######\n#######\n#######\n#######"))).toEqual(196);
  });

  test("part 2 - real input", async () => expect(part2(parse(await input(DAY)))).toEqual(2544));
});
