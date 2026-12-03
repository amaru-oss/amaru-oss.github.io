'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { contrastPairs } from '@/lib/design-tokens';

/**
 * Re-reads computed styles whenever the theme class on <html> changes, so the values shown
 * always come from app/styles/foundations.css, never from a copy.
 */
function useComputed<T>(read: (el: HTMLElement) => T, initial: T) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState<T>(initial);

  useEffect(() => {
    const update = () => {
      if (ref.current) setValue(read(ref.current));
    };
    update();
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
    // `read` is a stable module-level or inline function per render site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref, value] as const;
}

/** The computed value of a custom property in the element's theme scope. */
export function TokenValue({ name, fallback = 'not set' }: { name: string; fallback?: string }) {
  const [ref, value] = useComputed(
    (el) => getComputedStyle(el).getPropertyValue(name).trim(),
    '',
  );
  return (
    <span ref={ref} className="font-mono text-code">
      {value || fallback}
    </span>
  );
}

/** A computed CSS property of the nearest sample element (data-sample). */
export function StyleValue({ property }: { property: string }) {
  const [ref, value] = useComputed((el) => {
    const sample = el.closest('[data-sample-scope]')?.querySelector<HTMLElement>('[data-sample]');
    if (!sample) return '';
    const value = getComputedStyle(sample).getPropertyValue(property);
    // Tailwind stacks empty ring and inset layers into box-shadow; show only the visible ones.
    return value
      .split(/,(?![^(]*\))/)
      .map((layer) => layer.trim())
      .filter((layer) => !/^rgba\(0, 0, 0, 0\)|0px 0px 0px 0px/.test(layer))
      .join(', ');
  }, '');
  return (
    <span ref={ref} className="font-mono text-code break-all">
      {value || '…'}
    </span>
  );
}

function parseHex(value: string): [number, number, number] | null {
  // The CSS minifier may shorten #ffffff to #fff.
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value.trim());
  if (!m) return null;
  const hex = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

function luminance([r, g, b]: [number, number, number]) {
  const [R, G, B] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * R + 0.7152 * G + 0.0722 * B;
}

export function contrastRatio(fg: string, bg: string): number | null {
  const a = parseHex(fg);
  const b = parseHex(bg);
  if (!a || !b) return null;
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** WCAG contrast of each semantic pair, computed from the live token values in this scope. */
export function ContrastTable() {
  const [ref, rows] = useComputed((el) => {
    const style = getComputedStyle(el);
    return contrastPairs.map((pair) => ({
      ...pair,
      ratio: contrastRatio(
        style.getPropertyValue(pair.fg).trim(),
        style.getPropertyValue(pair.bg).trim(),
      ),
    }));
  }, [] as (typeof contrastPairs[number] & { ratio: number | null })[]);

  return (
    <span ref={ref} className="block overflow-x-auto">
      <table className="w-full text-left text-body-sm">
        <thead className="text-label text-muted-foreground">
          <tr>
            <th className="py-2 pr-4">Pair</th>
            <th className="py-2 pr-4">Use</th>
            <th className="py-2 pr-4">Ratio</th>
            <th className="py-2">AA</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const pass = row.ratio !== null && row.ratio >= row.min;
            return (
              <tr key={`${row.fg}${row.bg}`} className="border-t border-border">
                <td className="py-2 pr-4 font-mono text-code">
                  {row.fg} / {row.bg}
                </td>
                <td className="py-2 pr-4">{row.use}</td>
                <td className="py-2 pr-4 font-mono text-code">
                  {row.ratio === null ? '…' : `${row.ratio.toFixed(2)}:1`}
                </td>
                <td className={pass ? 'py-2 text-success' : 'py-2 text-destructive'}>
                  {row.ratio === null ? '…' : pass ? `✓ Pass (≥${row.min})` : `✕ Fail (<${row.min})`}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </span>
  );
}

/** Wraps a sample so StyleValue can find it. */
export function Sample({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div data-sample-scope className={className}>
      {children}
    </div>
  );
}
