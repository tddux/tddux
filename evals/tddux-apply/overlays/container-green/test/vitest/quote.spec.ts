import { register, reset } from '@/container';
import { quote } from '@/quote';

describe('quote', () => {
  afterEach(() => {
    reset();
  });

  it('adds no tax for a country without one', () => {
    expect(quote({ customer: 'ada', country: 'GL', amount: 200 })).toBe(200);
  });

  it('adds the tax of the country', () => {
    register('taxes', { percentFor: (country) => (country === 'SE' ? 10 : 0) });

    expect(quote({ customer: 'ada', country: 'SE', amount: 200 })).toBe(220);
  });
});
