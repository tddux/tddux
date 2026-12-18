import { GildedRose, Item } from '@/gilded-rose';

describe('Items marked as conjured', () => {
  it('lose two quality a day while before their sell-by date', () => {
    const shop = new GildedRose([new Item('Mana Cake', 5, 20, true)]);

    const [cake] = shop.updateQuality();

    expect(cake.quality).toBe(18);
  });
});
