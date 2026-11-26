declare const uuid7Brand: unique symbol;

export const uuid7Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
/**
 * Unique identifier following UUID v7 (8-4-4-12)
 */
type UUID7 = string & { readonly [uuid7Brand]: true };

/**
 * Ensures that a string is a valid UUID v7
 * @param s
 * @returns the validated UUID
 */
export const isUuid7 = (s: string): UUID7 => {
	if (!uuid7Regex.test(s)) {
		throw new Error('invalid UUID7');
	}
	return s as UUID7;
};

/**
 * An item that the organziation recognizes as a valid entity in contracts
 */
export type Contractable = {
	/**
	 * Unique identifier of a contractable item
	 */
	identity: UUID7;
	/**
	 * Human readable name of item
	 */
	name: string;
	/**
	 * Short summary of itme
	 */
	description: string;
	/**
	 * Authorative source for item
	 */
	href: string;
};
