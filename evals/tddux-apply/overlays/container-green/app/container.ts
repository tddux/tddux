export interface Services {
  taxes: { percentFor(country: string): number };
  discounts: { percentFor(customer: string): number };
}

const defaults: Services = {
  taxes: { percentFor: (country) => (country === 'DK' ? 25 : 0) },
  discounts: { percentFor: () => 0 },
};

let services = { ...defaults };

export function register<K extends keyof Services>(name: K, service: Services[K]): void {
  services[name] = service;
}

export function resolve<K extends keyof Services>(name: K): Services[K] {
  return services[name];
}

export function reset(): void {
  services = { ...defaults };
}
