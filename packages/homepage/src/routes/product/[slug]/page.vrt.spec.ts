import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import { products, type ProductCopyId } from '../../configurations.js';
import ProductPage from './+page.svelte';

describe.each(products.map((product) => product.copyId))(
	'Product %s page',
	(copyId: ProductCopyId) => {
		it('renders correctly', async () => {
			setRoutePageUrl(`/product/${copyId}`);

			await render(ProductPage, { data: { copyId } });

			await expect(vitestPage.getByLandmark(`product-${copyId}`)).toMatchScreenshot();
		});
	}
);
