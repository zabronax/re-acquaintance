export const registrationKinds = ['self-serviced', 'referred', 'sponsored'] as const;

export type RegistrationKind = (typeof registrationKinds)[number];

export const registrationPaths = {
	'self-serviced': '/registration',
	referred: '/registration/referred',
	sponsored: '/registration/sponsored'
} as const satisfies Record<RegistrationKind, string>;
