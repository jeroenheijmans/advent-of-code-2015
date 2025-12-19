import { describe, expect, it } from "bun:test";

const day = "day02";

const example1 = `
2x3x4
1x1x10`;

function parseInput(input: string) {
  return input
    .split(/\r?\n/gi)
    .filter((x) => !!x)
    .map((x) => x.split("x").map(n => parseInt(n)).toSorted((a, b) => a - b));
}

function part1(data: number[][]) {
  return data.reduce((result, gift) => 
    result 
    + (gift[0]! * gift[1]! * 3)
    + (gift[0]! * gift[2]! * 2)
    + (gift[1]! * gift[2]! * 2),
  0);
}

function part2(data: number[][]) {
  return data.reduce((result, gift) => 
    result + gift[0]! * 2 + gift[1]! * 2 + gift[0]! * gift[1]! * gift[2]!,
  0);
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  it("should solve part 1 (example 1)", () => {
    const result = part1(parseInput(example1));
    expect(result).toEqual(101);
  });

    it("should solve part 1", () => {
      const result = part1(parseInput(input));
      expect(result).toEqual(1586300);
    });

  it("should solve part 2 (example 1)", () => {
    const result = part2(parseInput(example1));
    expect(result).toEqual(48);
  });

  it("should solve part 2", () => {
    const result = part2(parseInput(input));
    expect(result).toEqual(3737498);
  });
});