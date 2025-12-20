import { describe, expect, it } from "bun:test";

const day = "day06";

function parseInput(input: string) {
  return input
    .split(/\r?\n/gi)
    .filter((x) => !!x)
    .map((x) => x.match(/(.*) (\d+,\d+) through (\d+,\d+)/) || [])
    .map(([, variant, from, to]) => ({
      variant: variant || "",
      from: from?.split(",").map(n => parseInt(n)) as [number, number],
      to: to?.split(",").map(n => parseInt(n)) as [number, number],
    }));
}

function part1(data: { variant: string, from: [number, number], to: [number, number] }[]) {
  let lights = new Set<string>();
  data.forEach(({variant, from, to}) => {
    for (let x = from[0]; x <= to[0]; x++) {
      for (let y = from[1]; y <= to[1]; y++) {
        const key = `${x};${y}`;
        if (variant === "turn on") lights.add(key);
        else if (variant === "turn off") lights.delete(key);
        else if (lights.has(key)) lights.delete(key);
        else lights.add(key);
      }
    }
  });
  return lights.size;
}

function part2(data: { variant: string, from: [number, number], to: [number, number] }[]) {
  let lights = {} as Record<string, number>;
  data.forEach(({variant, from, to}) => {
    for (let x = from[0]; x <= to[0]; x++) {
      for (let y = from[1]; y <= to[1]; y++) {
        const key = `${x};${y}`;
        if (variant === "turn on") lights[key] = (lights[key] || 0) + 1;
        else if (variant === "turn off") lights[key] = Math.max(0, (lights[key] || 0) -1);
        else lights[key] = (lights[key] || 0) + 2;
      }
    }
  });
  return Object.keys(lights).reduce((acc, next) => acc + lights[next]!, 0 as number);
}

describe(`${day}`, async () => {
  const input = await Bun.file(`src/${day}.txt`).text();

  it("should solve part 1", () => {
    const result = part1(parseInput(input));
    expect(result).toEqual(569999);
  });

  it("should solve part 2", () => {
    const result = part2(parseInput(input));
    expect(result).toEqual(17836115);
  });
});