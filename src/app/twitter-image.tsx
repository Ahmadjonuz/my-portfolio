import { ogSize, renderOg } from '@/lib/og';

export const alt = 'Ahmadjon Karimov | Frontend Developer, Network Engineer, DevOps Enthusiast';
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOg();
}
