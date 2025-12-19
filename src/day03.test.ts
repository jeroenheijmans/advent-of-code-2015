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
  const visited = new Set<string>();
  let x1 = 0, y1 = 0;
  let x2 = 0, y2 = 0;
  visited.add("0;0");
  for (let i = 0; i < data.length; i++) {
    const char1 = data[i] as keyof typeof dirs;
    x1 += dirs[char1].dx;
    y1 += dirs[char1].dy;
    const key1 = `${x1};${y1}`;
    visited.add(key1);

    i++;

    const char2 = data[i] as keyof typeof dirs;
    x2 += dirs[char2].dx;
    y2 += dirs[char2].dy;
    const key2 = `${x2};${y2}`;
    visited.add(key2);
  };
  return visited.size;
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

  it("should solve part 2 (example 1)", () => {
    const result = part2(parseInput(example1));
    expect(result).toEqual(11);
  });

  it("should solve part 2", () => {
    const result = part2(parseInput(input));
    expect(result).toEqual(-1);
  });
});