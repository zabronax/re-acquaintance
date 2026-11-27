import { expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

export const wcagAxeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] as const;

type AxeResults = Awaited<ReturnType<AxeBuilder['analyze']>>;
type AxeViolation = AxeResults['violations'][number];

function formatViolations(path: string, violations: AxeViolation[]) {
	if (violations.length === 0) {
		return '';
	}

	const lines = violations.flatMap((rule) => [
		`[${path}] ${rule.id} (${rule.impact ?? 'unknown'}): ${rule.help}`,
		...rule.nodes.slice(0, 3).map((node) => `  • ${node.target.join(' ')}`),
		...(rule.nodes.length > 3 ? [`  … and ${rule.nodes.length - 3} more node(s)`] : [])
	]);

	return lines.join('\n');
}

/** Let enter animations finish so axe measures final contrast, not mid-transition opacity. */
async function waitForPageSettled(page: Page) {
	await page.waitForLoadState('load');
	await page
		.waitForFunction(
			() => {
				const animations = document.getAnimations();
				return (
					animations.length === 0 ||
					animations.every((animation) => animation.playState !== 'running')
				);
			},
			undefined,
			{ timeout: 5_000 }
		)
		.catch(() => {
			/* no running animations API or long-running animation */
		});
}

export async function expectPageMeetsWcag(page: Page, path: string) {
	await page.goto(path);
	await waitForPageSettled(page);

	const results = await new AxeBuilder({ page }).withTags([...wcagAxeTags]).analyze();

	expect(results.violations, formatViolations(path, results.violations) || undefined).toEqual([]);
}
