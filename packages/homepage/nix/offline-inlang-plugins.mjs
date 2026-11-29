/**
 * Satisfy Inlang's plugin loader from the installed packages.
 *
 * `@inlang/sdk` fetches each `project.inlang` module URL and will not read the
 * filesystem. The Nix build has no network, so an empty catalog is compiled and
 * every message call becomes `undefined()`. These two packages are the bytes
 * behind the pinned jsDelivr URLs.
 */

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(import.meta.url);

const files = new Map(
	['@inlang/plugin-message-format', '@inlang/plugin-m-function-matcher'].map((name) => {
		const entry = require.resolve(name);
		const pkg = JSON.parse(
			readFileSync(path.join(path.dirname(entry), '..', 'package.json'), 'utf8')
		);
		const url = `https://cdn.jsdelivr.net/npm/${name}@${pkg.version}/dist/index.js`;
		return [url, readFileSync(entry)];
	})
);

const original = globalThis.fetch.bind(globalThis);

globalThis.fetch = async (input, init) => {
	const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
	if (url.startsWith('https://cdn.jsdelivr.net/npm/@inlang/')) {
		const body = files.get(url);
		if (body === undefined) {
			throw new Error(
				`${url} is not installed. Pin it in project.inlang and add that version to the homepage devDependencies.`
			);
		}
		return new Response(body, {
			status: 200,
			headers: { 'content-type': 'text/javascript; charset=utf-8' }
		});
	}
	return original(input, init);
};
