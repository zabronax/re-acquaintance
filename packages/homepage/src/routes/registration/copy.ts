import * as m from '#lib/paraglide/messages.js';
import type { RegistrationKind } from './kinds';

export const registrationCopy = (kind: RegistrationKind) => {
	const byKind = {
		'self-serviced': {
			sectionLabel: m.registration_self_serviced_section_label,
			title: m.registration_self_serviced_title,
			description: m.registration_self_serviced_description
		},
		referred: {
			sectionLabel: m.registration_referred_section_label,
			title: m.registration_referred_title,
			description: m.registration_referred_description
		},
		sponsored: {
			sectionLabel: m.registration_sponsored_section_label,
			title: m.registration_sponsored_title,
			description: m.registration_sponsored_description
		}
	} as const;

	const entry = byKind[kind];
	return {
		sectionLabel: entry.sectionLabel(),
		title: entry.title(),
		description: entry.description()
	};
};
