import { describe, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import { page as vitestPage } from 'vitest/browser';
import { productsContent } from '#lib/content/index.js';
import { expectContentPageInvariants } from '#lib/test/content-page-invariants.js';
import { setRoutePageUrl } from '#lib/test/set-route-page-url.js';
import { products, type ProductCopyId } from '../../configurations.js';
import ProductPage from './+page.svelte';

describe.each(products.map((product) => product.copyId))(
	'Product %s page',
	(copyId: ProductCopyId) => {
		it('satisfies content page invariants', async () => {
			setRoutePageUrl(`/product/${copyId}`);
			const item = productsContent().items[copyId];

			await render(ProductPage, { data: { copyId } });

			await expectContentPageInvariants(vitestPage, {
				section: `product-${copyId}`,
				heading: item.name
			});
		});
	}
);
