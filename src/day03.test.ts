import { describe, expect, it } from "bun:test";

const day = "day03";

const example1 = `^v^v^v^v^v`;

function parseInput(input: string) {
  return input.trim();
}

const dirs = {
  "^": { dx: +0, dy: -1 },
  ">": { dx: +1, dy: +0 },
  "<": { dx: -1, dy: +0 },
  "v": { dx: +0, dy: +1 },
}

function part1(data: string) {
  const visited = new Set<string>();
  let x = 0, y = 0;
  (data.split("") as (keyof typeof dirs)[]).forEach((char) => {
    x += dirs[char].dx;
    y += dirs[char].dy;
    const key = `${x};${y}`;
    visited.add(key);
  });
  return visited.size;
}

function part2(data: string) {
  let answer = 0;
  return answer;
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  it("should solve part 1 (example 1)", () => {
    const result = part1(parseInput(example1));
    expect(result).toEqual(2);
  });

    it("should solve part 1", () => {
      const result = part1(parseInput(input));
      expect(result).toEqual(2565);
    });

  // it("should solve part 2 (example 1)", () => {
  //   const result = part2(parseInput(example1));
  //   expect(result).toEqual(-1);
  // });

  // it("should solve part 2", () => {
  //   const result = part2(parseInput(input));
  //   expect(result).toEqual(-1);
  // });
});