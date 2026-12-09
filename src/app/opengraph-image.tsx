import { ImageResponse } from 'next/og';
import { profile } from '@/content/profile';

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '80px',
        background: '#1f3864',
        color: '#ffffff',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ fontSize: 34, opacity: 0.8, letterSpacing: 2 }}>
        {profile.role.toUpperCase()}
      </div>
      <div style={{ fontSize: 88, fontWeight: 700, marginTop: 16 }}>{profile.name}</div>
      <div style={{ fontSize: 40, marginTop: 24, opacity: 0.9 }}>{profile.stack}</div>
    </div>,
    size,
  );
}
