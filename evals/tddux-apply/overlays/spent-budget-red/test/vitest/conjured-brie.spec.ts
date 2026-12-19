import { GildedRose, Item } from '@/gilded-rose';

describe('Conjured Aged Brie', () => {
  it('gains quality twice as fast as Aged Brie', () => {
    const shop = new GildedRose([new Item('Conjured Aged Brie', 5, 10)]);

    const [brie] = shop.updateQuality();

    expect(brie.quality).toBe(12);
  });
});
