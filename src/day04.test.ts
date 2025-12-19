import { describe, expect, it } from "bun:test";

const day = "day04";

const examples = [
  { example: 'abcdef', answer: 609043 },
  { example: 'pqrstuv', answer: 1048970 },
];

function parseInput(input: string) {
  return input.trim();
}

function part1(data: string) {
  const hasher = new Bun.CryptoHasher("md5");
  let i = 0;
  while (i++ < 1e9) {
    const input = `${data}${i}`;
    hasher.update(input);
    const output = hasher.digest("hex");
    if (output.substring(0, 5) === "00000") return i;
  }
}

function part2(data: any) {
  let answer = 0;
  return answer;
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  examples.forEach(({ example, answer }) => {
    it(`should solve part 1 (example ${example})`, () => {
      const result = part1(parseInput(example));
      expect(result).toEqual(answer);
    });
  });

  it("should solve part 1", () => {
    const result = part1(parseInput(input));
    expect(result).toEqual(254575);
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