import { services } from '../configurations.js';
import type { ServiceCopyId } from '../configurations.js';

export const serviceSlugToCopyId = Object.fromEntries(
	services.map((service) => [service.href.replace('/service/', ''), service.copyId])
) as Record<string, ServiceCopyId>;

export function serviceCopyIdFromSlug(slug: string): ServiceCopyId | undefined {
	return serviceSlugToCopyId[slug];
}
