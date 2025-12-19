import { describe, expect, it } from "bun:test";

const day = "day04";

const examples = [
  { example: 'abcdef', answer: 609043 },
  { example: 'pqrstuv', answer: 1048970 },
];

function parseInput(input: string) {
  return input.trim();
}

function solve(data: string, length = 5) {
  const expected = "0".repeat(length);
  const hasher = new Bun.CryptoHasher("md5");
  let i = 0;
  while (i++ < 1e9) {
    const input = `${data}${i}`;
    hasher.update(input);
    const output = hasher.digest("hex");
    if (output.substring(0, length) === expected) return i;
  }
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  examples.forEach(({ example, answer }) => {
    it(`should solve part 1 (example ${example})`, () => {
      const result = solve(parseInput(example));
      expect(result).toEqual(answer);
    });
  });

  it("should solve part 1", () => {
    const result = solve(parseInput(input));
    expect(result).toEqual(254575);
  });

  it("should solve part 2", () => {
    const result = solve(parseInput(input), 6);
    expect(result).toEqual(1038736);
  });
});