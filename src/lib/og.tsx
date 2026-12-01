import { ImageResponse } from 'next/og';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export const ogSize = { width: 1200, height: 630 };

// Link-preview card (Telegram, LinkedIn, WhatsApp...). Uses public/images/me.jpg when it exists.
export function renderOg() {
  let photo: string | null = null;
  try {
    const buf = readFileSync(join(process.cwd(), 'public/images/me.jpg'));
    photo = `data:image/jpeg;base64,${buf.toString('base64')}`;
  } catch {}

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#090C0F', color: '#F7F9FA', padding: 64, position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 640 }}>
          <div style={{ display: 'flex', fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>
            AK<span style={{ color: '#8BB8E8' }}>.</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 104, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>Ahmadjon</div>
            <div style={{ display: 'flex', fontSize: 104, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>Karimov</div>
            <div style={{ display: 'flex', marginTop: 28, fontSize: 44, fontWeight: 700, color: '#8BB8E8' }}>Frontend Developer</div>
            <div style={{ display: 'flex', marginTop: 8, fontSize: 30, color: '#A6B0B5' }}>Network Engineer  •  DevOps Enthusiast</div>
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: '#77838C' }}>React  •  Next.js  •  Linux  •  Networks</div>
        </div>
        <div style={{ display: 'flex', position: 'absolute', right: 64, top: 64, bottom: 64, width: 440, borderRadius: 36, border: '2px solid #414A50', background: '#141A20', overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="" width={440} height={502} style={{ width: 440, height: 502, objectFit: 'cover' }} />
          ) : (
            <div style={{ display: 'flex', fontSize: 140, fontWeight: 700, color: '#8BB8E8' }}>AK</div>
          )}
        </div>
        <div style={{ display: 'flex', position: 'absolute', left: 0, right: 0, bottom: 0, height: 8, background: '#8BB8E8' }} />
      </div>
    ),
    { ...ogSize },
  );
}
