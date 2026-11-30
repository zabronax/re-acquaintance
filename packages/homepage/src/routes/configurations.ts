import { isUuid7, type Contractable } from '#lib/business/types.ts';

export type ProductCopyId = 'one' | 'two' | 'three';
export type ServiceCopyId = 'consultation' | 'implementation' | 'support';

/** Catalogue identity. Localized name and description live in content, keyed by copyId. */
type CatalogEntry = Pick<Contractable, 'identity'> & {
	href: `/${string}`;
};

type Product = CatalogEntry & { image: string; copyId: ProductCopyId };
type Service = CatalogEntry & { icon: string; copyId: ServiceCopyId };

export const sections = {
	hero: 'hero',
	aboutUs: 'about-us',
	products: 'products',
	services: 'services',
	testimonials: 'testimonials'
} as const;

export const products: Product[] = [
	{
		identity: isUuid7('01a2186f-6c76-7d12-a594-64f0c09eb72a'),
		copyId: 'one',
		image: '/images/product-one.webp',
		href: '/product/one' as const
	},
	{
		identity: isUuid7('01a21870-4caf-79d2-8291-7aaa339fc953'),
		copyId: 'two',
		image: '/images/product-two.webp',
		href: '/product/two' as const
	},
	{
		identity: isUuid7('01a21870-f70d-7003-9c68-7658abfe22f3'),
		copyId: 'three',
		image: '/images/product-three.webp',
		href: '/product/three' as const
	}
];

export const services: Service[] = [
	{
		identity: isUuid7('01a21871-908f-7323-b474-edc3ddfd469d'),
		copyId: 'consultation',
		icon: '💡',
		href: '/service/consultation-and-planning'
	},
	{
		identity: isUuid7('01a21872-d92b-7532-9445-bda0c9a9b540'),
		copyId: 'implementation',
		icon: '⚙️',
		href: '/service/implementation-and-setup'
	},
	{
		identity: isUuid7('01a21873-94e8-7842-af7c-6c4d26156b2b'),
		copyId: 'support',
		icon: '🤝',
		href: '/service/ongoing-support'
	}
];
