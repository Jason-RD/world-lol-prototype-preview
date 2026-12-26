'use client';
import { createElement, useEffect, useRef } from 'react';
import { mountPerps } from './app.js';
export type Props = {
  route?: string;
  api?: string;
  assets?: string;
  theme?: 'dark' | 'light';
  embedded?: boolean;
  holdings?: () => { btcUsd: number; volInCart: number; ownsVol?: boolean };
  addToCart?: (symbol: string, amount: number) => void;
  onCapacity?: (report: { source: string; sizeUsd: number; observedAtMs: number; heldUsd: number }) => void;
  navigate?: (path: string) => void;
  home?: () => void;
  onTheme?: (theme: string) => void;
};
export function Perps(props: Props) {
  const host = useRef<HTMLDivElement>(null),
    handle = useRef<ReturnType<typeof mountPerps> | null>(null);
  const latest = useRef(props);
  latest.current = props;
  useEffect(() => {
    const controller = mountPerps(host.current!, {
      ...props,
      holdings: () => latest.current.holdings?.(),
      onCapacity: (v: Parameters<NonNullable<Props['onCapacity']>>[0]) => latest.current.onCapacity?.(v),
      addToCart: props.addToCart
        ? (symbol: string, n: number) => latest.current.addToCart?.(symbol, n)
        : undefined,
      navigate: props.navigate ? (p: string) => latest.current.navigate?.(p) : undefined,
      onTheme: (theme: string) => latest.current.onTheme?.(theme),
    });
    handle.current = controller;
    return () => {
      controller.destroy();
      handle.current = null;
    };
  }, [props.assets, props.api, props.embedded]);
  useEffect(() => {
    if (props.route) handle.current?.navigate(props.route);
  }, [props.route]);
  useEffect(() => {
    if (props.theme) handle.current?.theme(props.theme);
  }, [props.theme]);
  return createElement('div', { ref: host });
}
export function PerpTokens({ symbol = 'VOL', ...props }: Props & { symbol?: string }) {
  return createElement(Perps, {
    ...props,
    route: '/perp-tokens/' + symbol + '/',
  });
}
