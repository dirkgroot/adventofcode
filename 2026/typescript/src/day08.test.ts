import {describe, expect, test} from "vitest";
import {input} from "./input";

const DAY = 8;
const EXAMPLE = "Seed: abcde\nPassword start: 60\nPassword length: 8";

interface Puzzle {
  seed: string,
  start: number,
  length: number
}

const parse = (input: string) => {
  const lines = input.split("\n");
  return {
    seed: lines[0].split(" ")[1],
    start: parseInt(lines[1].split(" ")[2]),
    length: parseInt(lines[2].split(" ")[2]),
  };
};

const part1 = (input: Puzzle) => findPassword(input);
const part2 = (input: Puzzle) => findPassword(input, 100_000_000_000_000);

const findPassword = (input: Puzzle, add: number = 0) => {
  let password = "";

  for (let i = input.start - 1 + add; i < input.start - 1 + add + input.length; i++) {
    password += input.seed[findOriginalIndexInSeed(input.seed.length, i)];
  }

  return password;
};

const findOriginalIndexInSeed = (seedLength: number, index: number) => {
  if (index < seedLength) return index;

  const destinationChunk = Math.floor((-1 + Math.sqrt(1 + 8 * (index - seedLength))) / 2) + 1;
  const totalLength = destinationChunk * (1 + destinationChunk) / 2 + seedLength;
  const chunkSourceStartIndex = destinationChunk - 1;
  const indexInDestinationChunkFromBack = totalLength - 1 - index;
  const sourceIndex = chunkSourceStartIndex + indexInDestinationChunkFromBack;

  return findOriginalIndexInSeed(seedLength, sourceIndex);
};

describe("Day 08", () => {
  test("part 1 - example", async () => expect(part1(parse(EXAMPLE))).toEqual("dceacbed"));
  test("part 1 - real input", async () => expect(part1(parse(await input(DAY)))).toEqual("kqrbhfpvqrpfkqrb"));

  test("part 2 - example", async () => expect(part2(parse(EXAMPLE))).toEqual("edebcaac"));
  test("part 2 - real input", async () => expect(part2(parse(await input(DAY)))).toEqual("bhffprqvpbhqkfqv"));
});
