import { GildedRose, Item } from '@/gilded-rose';

describe('Supplier catalog', () => {
  it('takes the daily quality loss of an item from the supplier catalog', () => {
    const catalog = { qualityLossPerDay: () => 3 };
    const shop = new GildedRose([new Item('Elixir of the Mongoose', 5, 20)], catalog);

    const [elixir] = shop.updateQuality();

    expect(elixir.quality).toBe(17);
  });
});
