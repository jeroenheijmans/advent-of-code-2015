import { describe, expect, it } from "bun:test";

const day = "day04";

const examples = [
  { example: 'abcdef', answer: 609043 },
  { example: 'pqrstuv', answer: 1048970 },
];

function solve(data: string, length = 5) {
  const expected = "0".repeat(length);
  const hasher = new Bun.CryptoHasher("md5");
  let i = 0;
  while (true) {
    hasher.update(data + (++i));
    if (hasher.digest("hex").startsWith(expected)) return i;
  }
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  examples.forEach(({ example, answer }) => {
    it(`should solve part 1 (example ${example})`, () => {
      const result = solve(example);
      expect(result).toEqual(answer);
    });
  });

  it("should solve part 1", () => {
    const result = solve(input);
    expect(result).toEqual(254575);
  });

  it("should solve part 2", () => {
    const result = solve(input, 6);
    expect(result).toEqual(1038736);
  });
});