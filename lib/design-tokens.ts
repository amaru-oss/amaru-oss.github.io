/**
 * Names of the design tokens defined in app/styles/foundations.css, for the foundations page.
 * Only names and descriptions live here: values are always read from the CSS at runtime, so
 * foundations.css stays the single source of truth.
 */

export interface TokenInfo {
  name: string;
  label: string;
  usage: string;
}

export const brandColors: TokenInfo[] = [
  { name: '--amaru-obsidian', label: 'Obsidian', usage: 'Deepest dark surfaces' },
  { name: '--amaru-forest', label: 'Forest', usage: 'Deep brand green' },
  { name: '--amaru-teal', label: 'Teal', usage: 'Primary brand color' },
  { name: '--amaru-emerald', label: 'Emerald', usage: 'Secondary brand color' },
  { name: '--amaru-bronze', label: 'Bronze', usage: 'Warm accent' },
  { name: '--amaru-gold', label: 'Gold', usage: 'Highlight accent' },
  { name: '--amaru-pale-gold', label: 'Pale Gold', usage: 'Soft gold' },
  { name: '--amaru-ivory', label: 'Ivory', usage: 'Warm neutral' },
];

/** Semantic color pairs: a surface and the text color used on it. */
export const semanticColors: { surface: string; text?: string; usage: string }[] = [
  { surface: '--background', text: '--foreground', usage: 'Page background and body text' },
  { surface: '--canvas', usage: 'Drawing and preview areas' },
  { surface: '--card', text: '--card-foreground', usage: 'Cards and raised panels' },
  { surface: '--popover', text: '--popover-foreground', usage: 'Menus, popovers, dialogs' },
  { surface: '--primary', text: '--primary-foreground', usage: 'Primary actions and links' },
  { surface: '--secondary', text: '--secondary-foreground', usage: 'Secondary actions, hover' },
  { surface: '--muted', text: '--muted-foreground', usage: 'Subdued surfaces and text' },
  { surface: '--accent', text: '--accent-foreground', usage: 'Gold highlights and emphasis' },
  { surface: '--sidebar', text: '--sidebar-foreground', usage: 'Navigation sidebar' },
  { surface: '--sidebar-accent', text: '--sidebar-accent-foreground', usage: 'Sidebar hover' },
  { surface: '--destructive', usage: 'Errors and destructive actions' },
  { surface: '--success', usage: 'Success status' },
  { surface: '--warning', usage: 'Warning status' },
  { surface: '--info', usage: 'Informational status' },
  { surface: '--border', usage: 'Separators and card borders' },
  { surface: '--input', usage: 'Form control borders' },
  { surface: '--ring', usage: 'Focus indicator' },
];

/** Foreground/background pairs checked against WCAG 2.2 AA. */
export const contrastPairs: { fg: string; bg: string; min: number; use: string }[] = [
  { fg: '--foreground', bg: '--background', min: 4.5, use: 'Body text' },
  { fg: '--card-foreground', bg: '--card', min: 4.5, use: 'Card text' },
  { fg: '--popover-foreground', bg: '--popover', min: 4.5, use: 'Menu text' },
  { fg: '--muted-foreground', bg: '--background', min: 4.5, use: 'Secondary text' },
  { fg: '--muted-foreground', bg: '--muted', min: 4.5, use: 'Text on muted surfaces' },
  { fg: '--muted-foreground', bg: '--sidebar', min: 4.5, use: 'Sidebar secondary text' },
  { fg: '--sidebar-foreground', bg: '--sidebar', min: 4.5, use: 'Sidebar text' },
  { fg: '--primary-foreground', bg: '--primary', min: 4.5, use: 'Primary button label' },
  { fg: '--primary', bg: '--background', min: 4.5, use: 'Links' },
  { fg: '--primary', bg: '--card', min: 4.5, use: 'Links on cards' },
  { fg: '--secondary-foreground', bg: '--secondary', min: 4.5, use: 'Secondary button label' },
  { fg: '--accent-foreground', bg: '--accent', min: 4.5, use: 'Highlighted text' },
  { fg: '--destructive', bg: '--background', min: 4.5, use: 'Error text' },
  { fg: '--success', bg: '--background', min: 4.5, use: 'Success text' },
  { fg: '--warning', bg: '--background', min: 4.5, use: 'Warning text' },
  { fg: '--info', bg: '--background', min: 4.5, use: 'Info text' },
  { fg: '--input', bg: '--background', min: 3, use: 'Control boundary (non-text)' },
  { fg: '--ring', bg: '--background', min: 3, use: 'Focus indicator (non-text)' },
  { fg: '--ring', bg: '--card', min: 3, use: 'Focus indicator on cards' },
];

export const fontFamilies: { name: string; label: string; className: string; usage: string }[] = [
  { name: '--font-display', label: 'Cinzel', className: 'font-display', usage: 'Display only: institutional and marketing titles. Never in documentation.' },
  { name: '--font-sans', label: 'Inter', className: 'font-sans', usage: 'Interface, headings and body text, including all documentation.' },
  { name: '--font-mono', label: 'JetBrains Mono', className: 'font-mono', usage: 'Code, identifiers, paths and commands.' },
];

export const typeRoles: { role: string; token: string; className: string; usage: string }[] = [
  { role: 'Display', token: '--text-display', className: 'text-display font-display', usage: 'Marketing display' },
  { role: 'Page title', token: '--text-title', className: 'text-title', usage: 'Main page headings' },
  { role: 'Section heading', token: '--text-heading', className: 'text-heading', usage: 'Section headings' },
  { role: 'Subheading', token: '--text-subheading', className: 'text-subheading', usage: 'Subsections' },
  { role: 'Body large', token: '--text-body-lg', className: 'text-body-lg', usage: 'Introductory text' },
  { role: 'Body', token: '--text-body', className: 'text-body', usage: 'Main content' },
  { role: 'Body small', token: '--text-body-sm', className: 'text-body-sm', usage: 'Descriptions' },
  { role: 'Control', token: '--text-control', className: 'text-control', usage: 'Buttons and controls' },
  { role: 'Label', token: '--text-label', className: 'text-label', usage: 'Labels and metadata' },
  { role: 'Caption', token: '--text-caption', className: 'text-caption', usage: 'Secondary information' },
  { role: 'Code', token: '--text-code', className: 'text-code font-mono', usage: 'Code and identifiers' },
];

/** Tailwind spacing steps (multiples of the 4px --spacing unit). */
export const spacingSteps = [1, 2, 3, 4, 6, 8, 10, 12, 16, 20, 24] as const;

export const radii = [
  { name: '--radius-sm', className: 'rounded-sm', usage: 'Badges, small controls' },
  { name: '--radius-md', className: 'rounded-md', usage: 'Buttons, inputs' },
  { name: '--radius-lg', className: 'rounded-lg', usage: 'Cards, panels' },
  { name: '--radius-xl', className: 'rounded-xl', usage: 'Dialogs, code blocks, large surfaces' },
];

export const shadows = [
  { name: '--shadow-color-sm', className: 'shadow-sm', label: 'shadow-sm', usage: 'Slightly raised: cards on hover' },
  { name: '--shadow-color-md', className: 'shadow-md', label: 'shadow-md', usage: 'Menus and popovers' },
  { name: '--shadow-color-lg', className: 'shadow-lg', label: 'shadow-lg', usage: 'Dialogs' },
];

export const motionTokens = [
  { name: '--duration-fast', usage: 'Color and opacity changes on hover and press' },
  { name: '--duration-standard', usage: 'Small movements: menus, collapsibles' },
  { name: '--duration-slow', usage: 'Larger surfaces: dialogs, drawers' },
  { name: '--ease-standard', usage: 'Default easing curve' },
];

export const layoutTokens = [
  { name: '--container-content', usage: 'Max width of marketing and reference pages (max-w-content)' },
  { name: '--container-prose-content', usage: 'Max width of long text outside the docs (max-w-prose-content)' },
  { name: '--layout-gutter', usage: 'Horizontal page padding: 16px, 24px from 640px, 32px from 1024px' },
  { name: '--layout-section', usage: 'Vertical padding of a page section: 64px, 96px from 1024px' },
  { name: '--fd-layout-width', usage: 'Documentation layout width (Fumadocs, default 97rem)' },
];
