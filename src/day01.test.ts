import { describe, expect, it } from "bun:test";

const day = "day01";

const examples = [
  { example: '(())', answer: 0 },
  { example: '(((', answer: 3 },
  { example: '))(((((', answer: 3 },
  { example: '())', answer: -1 },
  { example: ')))', answer: -3 },
];

function parseInput(input: string) {
  return input.trim();
}

function part1(data: string) {
  return (data.match(/\(/g) || []).length - (data.match(/\)/g) || []).length;
}

function part2(data: any) {
  let answer = 0;
  return answer;
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  examples.forEach(({ example, answer }) => {
    it("should solve part 1 (example 1)", () => {
      const result = part1(parseInput(example));
      expect(result).toEqual(answer);
    });
  });

  it("should solve part 1", () => {
    const result = part1(parseInput(input));
    expect(result).toEqual(232);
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