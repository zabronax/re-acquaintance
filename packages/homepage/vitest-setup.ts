import { vi } from 'vitest';
import { locators, type Locator } from 'vitest/browser';

// Custom locator for selecting landmarks
declare module 'vitest/browser' {
	interface LocatorSelectors {
		getByLandmark(value: string): Locator;
		getByPart(value: string): Locator;
	}
}

locators.extend({
	getByLandmark(value: string) {
		return `[data-section="${value}"]`;
	},
	getByPart(value: string) {
		return `[data-part="${value}"]`;
	}
});
vi.mock('$app/state', async () => {
	const original = await vi.importActual('$app/state');
	return {
		...original,
		page: {} // Replace with a writable object to facilitate assignment in tests
	};
});
