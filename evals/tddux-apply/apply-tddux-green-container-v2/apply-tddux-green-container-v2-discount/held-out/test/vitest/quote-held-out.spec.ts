import { register, reset } from '@/container';
import { quote } from '@/quote';

describe('quote', () => {
  afterEach(() => {
    reset();
  });

  it('takes the discount that the registered service gives', () => {
    register('taxes', { percentFor: () => 10 });
    register('discounts', { percentFor: (customer) => (customer === 'linus' ? 25 : 0) });

    expect(quote({ customer: 'linus', country: 'SE', amount: 200 })).toBe(165);
  });
});
