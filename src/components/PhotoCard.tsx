'use client';

import { useEffect, useRef, useState } from 'react';

/** Your portrait. Put the file at /public/images/me.jpg. Until then the card shows your initials. */
export default function PhotoCard() {
  const [ok, setOk] = useState(true);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false);
  }, []);

  return (
    <div className={`photo${ok ? ' has' : ''}`}>
      {ok ? (
        <img ref={ref} src="/images/me.jpg" alt="Ahmadjon Karimov" onError={() => setOk(false)} />
      ) : (
        <span className="ph-i" aria-hidden="true">AK</span>
      )}
    </div>
  );
}
