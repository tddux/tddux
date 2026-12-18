import { GildedRose, Item } from './gilded-rose';

export function parseStock(text: string): Item[] {
  return text
    .trim()
    .split('\n')
    .map((line) => {
      const [name, sellIn, quality] = line.split(',');

      return { name, sellIn: Number(sellIn), quality: Number(quality) };
    });
}

export function nextDay(text: string): Item[] {
  return new GildedRose(parseStock(text)).updateQuality();
}
