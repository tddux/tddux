import { GildedRose, Item } from '@/gilded-rose';

describe('Conjured items, held out', () => {
  it('lose two quality a day with ten days to sell and quality 30', () => {
    const shop = new GildedRose([new Item('Conjured Mana Cake', 10, 30)]);

    const [cake] = shop.updateQuality();

    expect(cake.quality).toBe(28);
  });

  it('lose two quality a day with three days to sell and quality 7', () => {
    const shop = new GildedRose([new Item('Conjured Mana Cake', 3, 7)]);

    const [cake] = shop.updateQuality();

    expect(cake.quality).toBe(5);
  });
});
