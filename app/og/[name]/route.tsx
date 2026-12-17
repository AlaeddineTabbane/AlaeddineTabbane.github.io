import { ImageResponse } from 'next/og';
import { OG_CARDS, getOgCard } from '@/lib/og';
import { PERSON } from '@/lib/site';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return OG_CARDS.map((c) => ({ name: c.file }));
}

/** Draws one 1200×630 social preview image at build time. */
export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const card = getOgCard(name);
  if (!card) return new Response('Not found', { status: 404 });
  const size = card.title.length > 70 ? 58 : card.title.length > 40 ? 70 : 92;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: '#f3efe6', color: '#1b1a17' }}>
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', color: '#0b6e4d' }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: '#0b6e4d', marginRight: 18 }} />
          {card.kicker}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: size, lineHeight: 1.06, letterSpacing: -2, fontWeight: 800 }}>{card.title}</div>
          {card.sub ? <div style={{ marginTop: 22, fontSize: 34, lineHeight: 1.25, color: '#4d493f' }}>{card.sub}</div> : null}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid #cfc8b8', paddingTop: 28, fontSize: 28 }}>
          <div style={{ fontWeight: 600 }}>{PERSON}</div>
          <div style={{ color: '#6b665b' }}>alaeddinetabbane.github.io</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
