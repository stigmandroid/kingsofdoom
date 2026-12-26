/**
 * ==========================================================
 * Kings of Doom Command Center
 * ----------------------------------------------------------
 * Arquivo:
 * components/player/ArsenalCollection.tsx
 *
 * Responsabilidade:
 * Renderizar coleções de itens do arsenal, incluindo estados bloqueados e desbloqueados.
 *
 * Autor:
 * stigmandroid
 *
 * Última atualização:
 * 26/12/2026
 * ==========================================================
 */

import { UiText } from "@/components/ui/UiText";
import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import type { GameAsset } from "@/config/assets";

type ArmyItem = { name: string; level: number; village?: string };

export function ArsenalCollection<T extends ArmyItem>({
  assets,
  items,
  lockedLabel,
  getItemLabel,
  heroLayout = false,
  renderUnlocked,
}: {
  assets: ReadonlyArray<readonly [string, GameAsset]>;
  items?: readonly T[];
  lockedLabel: string;
  heroLayout?: boolean;
  getItemLabel: (name: string, fallback: string) => string;
  renderUnlocked: (item: T, label: string) => ReactNode;
}) {
  const unlocked = new Map<string, T>();
  for (const item of items ?? []) {
    if ((item.village && item.village !== "home") ||
        !Number.isFinite(item.level) || item.level <= 0) continue;
    const previous = unlocked.get(item.name);
    if (!previous || previous.level < item.level) unlocked.set(item.name, item);
  }

  const gridClass = heroLayout
    ? "grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6"
    : "grid grid-cols-4 gap-x-3 gap-y-5 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10";

  return (
    <div className={gridClass}>
      {assets.map(([name, asset]) => {
        const item = unlocked.get(name);
        const displayName = getItemLabel(name, asset.alt);
        return item ? (
          <Fragment key={name}>{renderUnlocked(item, displayName)}</Fragment>
        ) : (
          <LockedArsenalTile key={name} asset={asset} displayName={displayName} label={lockedLabel} heroLayout={heroLayout} />
        );
      })}
    </div>
  );
}

function LockedArsenalTile({ asset, displayName, label, heroLayout }: {
  asset: GameAsset;
  displayName: string;
  label: string;
  heroLayout: boolean;
}) {
  const width = heroLayout ? "max-w-24 sm:max-w-28" : "max-w-20 sm:max-w-24";
  const transform = `translateX(${asset.translateX ?? 0}px) translateY(${asset.translateY ?? 0}px) scale(${asset.scale ?? 1})`;

  return (
    <article className="text-center" title={`${displayName} — ${label}`}>
      <div className={`relative mx-auto aspect-square w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 ${width}`}>
        <div className="absolute inset-0 opacity-45 grayscale" style={{ transform }}>
          <Image src={asset.src} alt="" fill sizes={heroLayout ? "112px" : "96px"}
            className="object-contain p-1"
            unoptimized={asset.src === "/game-assets/squads/golem-witch-squad.png"} />
        </div>
        <span className="absolute bottom-1 left-1 rounded-lg border border-slate-700 bg-slate-950/90 p-1 text-slate-300">
          <span className="sr-only"><UiText value={label} /></span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 10h14v11H5z M8 10V7a4 4 0 0 1 8 0v3 M12 14v3" />
          </svg>
        </span>
      </div>
      <p className="mt-2 truncate text-xs font-bold text-slate-400" translate="no">{displayName}</p>
    </article>
  );
}
