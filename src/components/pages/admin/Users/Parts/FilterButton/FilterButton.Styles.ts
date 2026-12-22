import { tw } from '@/utils/ClassNames'

export const styles = tw({
  panelTitle: 'text-md font-semibold',
  panelFooter: 'flex items-center justify-between border-t border-line-subtle pt-3',
  // The look per state comes from data-state, so the JSX never switches classes.
  // group: lets the chevron inside react to this trigger's aria-expanded (group-aria-expanded: below).
  trigger:
    'group flex h-control-md items-center gap-1.5 rounded-sm border pr-2.5 pl-3 text-sm font-medium whitespace-nowrap data-[state=applied]:border-accent-line data-[state=applied]:bg-accent-subtle data-[state=applied]:text-accent-fg data-[state=idle]:border-line-input data-[state=idle]:bg-surface data-[state=idle]:text-fg data-[state=idle]:hover:border-fg data-[state=idle]:aria-expanded:border-fg data-[state=pending]:border-dashed data-[state=pending]:border-primary data-[state=pending]:bg-surface data-[state=pending]:text-accent-fg',
  pendingDot: 'size-1.5 rounded-full bg-primary',
  // On a span around the Icon. *: rotates the svg itself, not the span: pixel-identical to rotating the svg directly.
  chevron: 'group-aria-expanded:*:rotate-180',
})
