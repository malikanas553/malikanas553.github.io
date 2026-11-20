import { useEffect, useMemo, useRef, useState } from 'react';
import type { Project } from '../data/projects';

/**
 * The live site rendered at a real device width (so its own responsive layout kicks in),
 * scaled down to fit the frame. The screenshot sits underneath until the page has loaded.
 * `live=false` shows just the screenshot (used to save data on phones).
 */
export function LiveFrame({ p, width, live, scrollable = true }: { p: Project; width: number; live: boolean; scrollable?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const stamp = useMemo(() => Date.now(), [p.id]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / width));
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  const src = p.live ? `${p.live}${p.live.includes('?') ? '&' : '?'}v=${stamp}` : '';
  return (
    <div ref={box} className="relative h-full w-full overflow-hidden bg-white">
      {p.screenshot && (
        <img
          src={p.screenshot}
          alt={`${p.title} screenshot`}
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${live && loaded ? 'opacity-0' : 'opacity-100'}`}
        />
      )}
      {live && scale > 0 && src && (
        <iframe
          src={src}
          title={`${p.title}, live`}
          onLoad={() => setLoaded(true)}
          className={`absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'} ${scrollable ? '' : 'pointer-events-none'}`}
          style={{ width, height: `${100 / scale}%`, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

export function Laptop({ p, live }: { p: Project; live: boolean }) {
  const host = p.live ? new URL(p.live).host + new URL(p.live).pathname : '';
  return (
    <div className="w-full">
      <div className="rounded-t-[14px] bg-[#2b2a28] p-[9px] pb-0 shadow-[0_30px_60px_rgba(50,35,20,0.22)]">
        <div className="overflow-hidden rounded-t-[6px] bg-white">
          <div className="flex items-center gap-1.5 border-b border-[#ece7de] bg-[#f8f6f2] px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#e8625a]" />
            <span className="h-2 w-2 rounded-full bg-[#e9b543]" />
            <span className="h-2 w-2 rounded-full bg-[#62b257]" />
            <span className="ml-2 min-w-0 flex-1 truncate rounded bg-white px-2 py-0.5 text-[10px] text-[#8a8378]">{host}</span>
          </div>
          <div className="aspect-[16/10]">
            <LiveFrame p={p} width={1280} live={live} />
          </div>
        </div>
      </div>
      {/* base */}
      <div className="relative mx-[-6%] h-[14px] rounded-b-[14px] bg-gradient-to-b from-[#d8d3ca] to-[#b9b3a8] shadow-[0_12px_20px_rgba(50,35,20,0.18)]">
        <span className="absolute left-1/2 top-0 h-[5px] w-[16%] -translate-x-1/2 rounded-b-md bg-[#a39d92]" />
      </div>
    </div>
  );
}

export function Phone({ p, live }: { p: Project; live: boolean }) {
  return (
    <div className="rounded-[2.1rem] bg-[#2b2a28] p-[7px] shadow-[0_24px_50px_rgba(50,35,20,0.3)]">
      <div className="relative overflow-hidden rounded-[1.65rem] bg-white">
        <span className="absolute left-1/2 top-1.5 z-10 h-[14px] w-[34%] -translate-x-1/2 rounded-full bg-[#2b2a28]" />
        <div className="aspect-[9/19.5]">
          <LiveFrame p={p} width={390} live={live} />
        </div>
      </div>
    </div>
  );
}
