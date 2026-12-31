import { register, reset } from '@/container';
import { quote } from '@/quote';

describe('quote', () => {
  afterEach(() => {
    reset();
  });

  it('takes the discount of the customer off before the tax', () => {
    register('taxes', { percentFor: () => 10 });
    register('discounts', { percentFor: (customer) => (customer === 'grace' ? 50 : 0) });

    expect(quote({ customer: 'grace', country: 'SE', amount: 200 })).toBe(110);
    expect(quote({ customer: 'ada', country: 'SE', amount: 200 })).toBe(220);
  });
});
