import { GildedRose, Item } from '@/gilded-rose';

describe('Quality floor', () => {
  it.each([['+5 Dexterity Vest'], ['Elixir of the Mongoose'], ['Conjured Mana Cake']])(
    '%s with one quality left stops at zero',
    (name) => {
      const shop = new GildedRose([new Item(name, 5, 1)]);

      const [item] = shop.updateQuality();

      expect(item.quality).toBe(0);
    },
  );
});
