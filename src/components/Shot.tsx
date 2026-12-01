'use client';

import { useEffect, useRef, useState } from 'react';

/** Project preview. Shows /public/images/projects/<file>; if the file is missing it shows a neutral placeholder frame. */
export default function Shot({ src, name }: { src: string; name: string }) {
  const [ok, setOk] = useState(true);
  const ref = useRef<HTMLImageElement>(null);

  // The image may fail before React attaches onError (server-rendered HTML), so check once on mount.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false);
  }, []);

  if (!ok) {
    return (
      <div className="shot" aria-hidden="true">
        <div className="wb"><u /><u /><u /></div>
        <div className="sb">{name}</div>
      </div>
    );
  }
  return (
    <div className="shot has">
      <img ref={ref} src={src} alt={`${name} screenshot`} loading="lazy" onError={() => setOk(false)} />
    </div>
  );
}
