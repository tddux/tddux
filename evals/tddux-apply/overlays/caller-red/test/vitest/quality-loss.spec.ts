import { Item } from '@/gilded-rose';

describe('Item', () => {
  it('loses two quality a day when it is conjured', () => {
    const cake = new Item('Conjured Mana Cake', 5, 20);

    expect(cake.qualityLossPerDay()).toBe(2);
  });
});
