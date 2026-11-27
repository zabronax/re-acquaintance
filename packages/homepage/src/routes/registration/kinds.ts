export const registrationKinds = ['self-serviced', 'referred', 'sponsored'] as const;

export type RegistrationKind = (typeof registrationKinds)[number];

export const registrationPaths = {
	'self-serviced': '/registration',
	referred: '/registration/referred',
	sponsored: '/registration/sponsored'
} as const satisfies Record<RegistrationKind, string>;

export const registrationStubs: Record<
	RegistrationKind,
	{ sectionLabel: string; title: string; description: string }
> = {
	'self-serviced': {
		sectionLabel: 'Get started',
		title: 'Create your account',
		description:
			'Self-serviced sign-up has no existing relationship on the platform. Account creation is not connected yet.'
	},
	referred: {
		sectionLabel: 'Referral',
		title: 'Continue with your referral',
		description:
			'Referred sign-up is tied to an existing customer or partner. Referral validation is not connected yet.'
	},
	sponsored: {
		sectionLabel: 'Sponsored',
		title: 'Join under sponsorship',
		description:
			'Sponsored accounts are created and managed for you at first. Ownership transfer is not connected yet.'
	}
};
