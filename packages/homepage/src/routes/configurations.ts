import { isUuid7, type Contractable } from '#lib/business/types.ts';
type Product = Contractable & { image: string };
type Service = Contractable & { icon: string };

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
		name: 'Product One',
		description: 'A versatile solution designed to simplify your everyday workflow.',
		image: '/images/product-one.webp',
		href: '/product/one' as const
	},
	{
		identity: isUuid7('01a21870-4caf-79d2-8291-7aaa339fc953'),
		name: 'Product Two',
		description: 'A civersatile solution designed to simplify your everyday workflow.',
		image: '/images/product-two.webp',
		href: '/product/two' as const
	},
	{
		identity: isUuid7('01a21870-f70d-7003-9c68-7658abfe22f3'),
		name: 'Product Three',
		description: 'A practical addition for those looking to take things further.',
		image: '/images/product-three.webp',
		href: '/product/three' as const
	}
];

export const services: Service[] = [
	{
		identity: isUuid7('01a21871-908f-7323-b474-edc3ddfd469d'),
		name: 'Consultation & Planning',
		description: 'Get guidance on finding the right approach for your needs.',
		icon: '💡',
		href: '/service/consultation-and-planning'
	},
	{
		identity: isUuid7('01a21872-d92b-7532-9445-bda0c9a9b540'),
		name: 'Implementation & Setup',
		description: 'Get guidance on finding the right approach for your needs.',
		icon: '⚙️',
		href: '/service/implementation-and-setup'
	},
	{
		identity: isUuid7('01a21873-94e8-7842-af7c-6c4d26156b2b'),
		name: 'Ongoing Support',
		description: "We're here to help you maintain and improve your solutions.",
		icon: '🤝',
		href: '/service/ongoing-support'
	}
];
