import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { File, Files, Folder } from 'fumadocs-ui/components/files';
import { ImageZoom } from 'fumadocs-ui/components/image-zoom';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { Figure } from './docs/figure';

/**
 * Components available in every MDX page without importing them.
 *
 * Defaults (from fumadocs-ui/mdx): headings, code blocks, tables, Callout, Card, Cards.
 * Added here: Tabs/Tab, Steps/Step, Files/Folder/File, Accordions/Accordion,
 * zoomable images, and Figure (a framed image with a caption).
 *
 * To add a project-specific component, import it and add it to the object below.
 */
export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Tabs,
    Tab,
    Steps,
    Step,
    Files,
    Folder,
    File,
    Accordions,
    Accordion,
    Figure,
    img: (props: ComponentProps<'img'>) => (
      <ImageZoom {...(props as ComponentProps<typeof ImageZoom>)} />
    ),
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
