import Content from './ContentLayoutContent.svelte';
import Header from './ContentLayoutHeader.svelte';
import Root from './ContentLayoutRoot.svelte';

export const ContentLayout = {
	Root,
	Header,
	Content
} as const;

export { CONTENT_LAYOUT_HEADING_ID } from './constants.js';
