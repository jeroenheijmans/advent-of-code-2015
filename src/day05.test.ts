import { describe, expect, it } from "bun:test";

const day = "day05";

const examples = [
  { example: "ugknbfddgicrmopn", nice: true },
  { example: "aaa", nice: true },
  { example: "jchzalrnumimnmhp", nice: false },
  { example: "haegwjzuvuyypxyu", nice: false },
  { example: "dvszwmarrgswjxmb", nice: false },
];

const example2 = `
qjhvhtzxzqqjkmpb
xxyxx
uurcxstgmygtbstg
ieodomkazucvgmuy`;

function parseInput(input: string) {
  return input
    .split(/\r?\n/gi)
    .filter((x) => !!x);
}

function isNice(text: string) {
  if ((text.match(/[aeiou]/gi) || []).length < 3) return false;
  if (/(ab|cd|pq|xy)/.test(text)) return false;
  if (!(/([a-zA-Z])\1/gi.test(text))) return false;
  return true;
}

function isNice2(text: string) {
  if (!(/([a-zA-Z]{2}).*?\1/gi.test(text))) return false;
  if (!(/([a-zA-Z]).\1/gi.test(text))) return false;
  return true;
}

function part1(data: string[]) {
  return data.filter(line => isNice(line)).length;
}

function part2(data: string[]) {
  return data.filter(line => isNice2(line)).length;
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  examples.forEach(({ example, nice }) => {
    it(`should know that ${example} ${nice ? "isNice" : "isNaughty"}`, () => {
      expect(isNice(example)).toEqual(nice);
    });
  })

  it("should solve part 1", () => {
    const result = part1(parseInput(input));
    expect(result).toEqual(238);
  });

  it("should solve part 2 (example 1)", () => {
    const result = part2(parseInput(example2));
    expect(result).toEqual(2);
  });

  it("should solve part 2", () => {
    const result = part2(parseInput(input));
    expect(result).toEqual(69);
  });
});