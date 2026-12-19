import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';

export interface SatoriNode {
  type: string;
  props: Record<string, unknown>;
}

export interface LoadedFont {
  name: string;
  data: ArrayBuffer;
  weight: 500 | 600 | 700;
  style: 'normal';
}

export type OgCardInput =
  | { kind: 'home' }
  | {
      kind: 'doc';
      title: string;
      description: string;
      sectionLabel?: string;
      pathname: string;
    };

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

export const SECTION_LABELS: Record<string, string> = {
  guide: '使用指南',
  skills: 'Skills',
  theory: '原理与证据',
};

const FONT_USER_AGENT = 'Mozilla/5.0';
const BASE_FONTS_CSS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=JetBrains+Mono:wght@500;600';
const HOME_HEADLINE = '别让群里的人，把你的 Agent 骂傻了';
const HOME_SUBTITLE =
  '支持 Hermes、DSH、OpenClaw、Memoh、Codex、Antigravity 等主流工具。被怼稳得住，不瞎编、少烧 token。';
const HOME_BADGE = 'OPEN SOURCE · 4 AGENT SKILLS';
const HOME_SKILLS = ['anti-pua', 'self-correct', 'rethink', 'nvc'] as const;
const INSTALL_CMD = 'npx skills add p-toy-factory/anti-pua';
const SITE_HOST = 'anti-pua.vercel.app';

let baseFontsPromise: Promise<LoadedFont[]> | null = null;
const cjkFontsCache = new Map<string, Promise<LoadedFont[]>>();

/** Normalize a Starlight doc collection id into a URL-safe slug without index or file suffixes. */
export function normalizeDocSlug(id: string): string {
  const cleaned = id.replace(/^\/+|\/+$/g, '').replace(/\.(md|mdx)$/i, '');
  if (cleaned === 'index') {
    return '';
  }
  return cleaned.replace(/\/index$/i, '');
}

/** Resolve the human-readable top-level section label from a doc slug. */
export function getDocSectionLabel(slug: string): string | undefined {
  const normalized = normalizeDocSlug(slug);
  const sectionKey = normalized.split('/')[0] ?? '';
  return SECTION_LABELS[sectionKey];
}

function parseFontWeight(raw: string): 500 | 600 | 700 | null {
  if (raw === '500' || raw === '600' || raw === '700') {
    return Number(raw) as 500 | 600 | 700;
  }
  return null;
}

async function fetchGoogleFontFaces(cssUrl: string): Promise<LoadedFont[]> {
  const cssResponse = await fetch(cssUrl, {
    headers: { 'User-Agent': FONT_USER_AGENT },
  });
  if (!cssResponse.ok) {
    throw new Error(
      `Failed to fetch Google Fonts CSS (${cssResponse.status}): ${cssUrl}`,
    );
  }

  const cssText = await cssResponse.text();
  const faceBlocks = Array.from(cssText.matchAll(/@font-face\s*\{([^}]*)\}/g));

  const descriptors = faceBlocks
    .map((match) => {
      const block = match[1] ?? '';
      const familyMatch = block.match(/font-family:\s*['"]?([^'";]+)['"]?/);
      const weightMatch = block.match(/font-weight:\s*(\d+)/);
      const urlMatch = block.match(/src:\s*url\(([^)]+)\)/);
      const weight = parseFontWeight(weightMatch?.[1] ?? '');
      const name = familyMatch?.[1]?.trim() ?? '';
      const url = urlMatch?.[1]?.trim().replace(/^['"]|['"]$/g, '') ?? '';

      if (!name || !weight || !url) {
        return null;
      }
      return { name, weight, url };
    })
    .filter(
      (item): item is { name: string; weight: 500 | 600 | 700; url: string } =>
        item !== null,
    );

  if (descriptors.length === 0) {
    throw new Error(`No @font-face entries found in CSS from ${cssUrl}`);
  }

  return Promise.all(
    descriptors.map(async ({ name, weight, url }) => {
      const fontResponse = await fetch(url);
      if (!fontResponse.ok) {
        throw new Error(
          `Failed to fetch font binary (${fontResponse.status}): ${url}`,
        );
      }
      const data = await fontResponse.arrayBuffer();
      return { name, data, weight, style: 'normal' as const };
    }),
  );
}

async function loadBaseFonts(): Promise<LoadedFont[]> {
  if (!baseFontsPromise) {
    baseFontsPromise = fetchGoogleFontFaces(BASE_FONTS_CSS_URL).catch(
      (error) => {
        baseFontsPromise = null;
        throw error;
      },
    );
  }
  return baseFontsPromise;
}

async function loadCjkFonts(text: string): Promise<LoadedFont[]> {
  const uniqueNonAscii = Array.from(
    new Set(
      Array.from(text).filter((char) => (char.codePointAt(0) ?? 0) > 0x7f),
    ),
  )
    .sort()
    .join('');

  if (!uniqueNonAscii) {
    return [];
  }

  const cached = cjkFontsCache.get(uniqueNonAscii);
  if (cached) {
    return cached;
  }

  const cjkCssUrl = `https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@500;700&text=${encodeURIComponent(uniqueNonAscii)}`;
  const pending = fetchGoogleFontFaces(cjkCssUrl).catch((error) => {
    cjkFontsCache.delete(uniqueNonAscii);
    throw error;
  });

  cjkFontsCache.set(uniqueNonAscii, pending);
  return pending;
}

function el(
  type: string,
  style: Record<string, string | number>,
  children?: SatoriNode | SatoriNode[] | string | null,
): SatoriNode {
  if (children === undefined || children === null) {
    return { type, props: { style } };
  }
  return { type, props: { style, children } };
}

function collectCardText(input: OgCardInput): string {
  if (input.kind === 'home') {
    return [
      'Anti-PUA Skill',
      HOME_BADGE,
      HOME_HEADLINE,
      HOME_SUBTITLE,
      ...HOME_SKILLS,
      INSTALL_CMD,
      SITE_HOST,
    ].join('');
  }

  return [
    'Anti-PUA Skill',
    input.sectionLabel ?? '文档',
    input.title,
    input.description,
    INSTALL_CMD,
    `${SITE_HOST}${input.pathname}`,
  ].join('');
}

function buildOgTree(input: OgCardInput): SatoriNode {
  const badgeLabel =
    input.kind === 'home' ? HOME_BADGE : (input.sectionLabel ?? '文档');
  const domainLabel =
    input.kind === 'home' ? SITE_HOST : `${SITE_HOST}${input.pathname}`;

  const centerBlock =
    input.kind === 'home'
      ? el(
          'div',
          {
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          },
          [
            el(
              'div',
              {
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                color: '#111318',
              },
              HOME_HEADLINE,
            ),
            el(
              'div',
              {
                fontSize: 26,
                fontWeight: 500,
                lineHeight: 1.5,
                color: '#4b5563',
                maxWidth: 960,
              },
              HOME_SUBTITLE,
            ),
            el(
              'div',
              {
                display: 'flex',
                flexDirection: 'row',
                gap: 12,
                marginTop: 6,
              },
              HOME_SKILLS.map((skill) =>
                el(
                  'div',
                  {
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    backgroundColor: '#ffffff',
                    border: '1px solid #dbe3f0',
                    borderRadius: 999,
                    padding: '8px 16px',
                    fontFamily: 'JetBrains Mono',
                    fontSize: 18,
                    fontWeight: 600,
                    color: '#111318',
                  },
                  [
                    el('div', {
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: '#1d4ed8',
                    }),
                    el('span', {}, skill),
                  ],
                ),
              ),
            ),
          ],
        )
      : el(
          'div',
          {
            display: 'flex',
            flexDirection: 'column',
            gap: 22,
          },
          [
            el(
              'div',
              {
                fontSize: input.title.length > 18 ? 48 : 56,
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                color: '#111318',
              },
              input.title,
            ),
            el(
              'div',
              {
                fontSize: 26,
                fontWeight: 500,
                lineHeight: 1.55,
                color: '#4b5563',
                maxWidth: 980,
              },
              input.description,
            ),
          ],
        );

  return el(
    'div',
    {
      width: '100%',
      height: '100%',
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      backgroundColor: '#f7f7f5',
      color: '#111318',
      fontFamily: 'Inter, Noto Sans SC',
      fontWeight: 500,
      position: 'relative',
      padding: '56px 68px 52px',
    },
    [
      el('div', {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: 8,
        backgroundColor: '#1d4ed8',
      }),
      el(
        'div',
        {
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        [
          el(
            'div',
            {
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 14,
            },
            [
              el(
                'div',
                {
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  backgroundColor: 'rgba(29, 78, 216, 0.14)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
                el('div', {
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  backgroundColor: '#1d4ed8',
                }),
              ),
              el(
                'div',
                {
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  color: '#111318',
                },
                'Anti-PUA Skill',
              ),
            ],
          ),
          el(
            'div',
            {
              display: 'flex',
              alignItems: 'center',
              fontFamily: 'JetBrains Mono, Noto Sans SC',
              fontSize: 16,
              fontWeight: 600,
              color: '#1d4ed8',
              backgroundColor: 'rgba(29, 78, 216, 0.08)',
              border: '1px solid rgba(29, 78, 216, 0.22)',
              borderRadius: 999,
              padding: '8px 18px',
            },
            badgeLabel,
          ),
        ],
      ),
      centerBlock,
      el(
        'div',
        {
          width: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: 28,
          borderTop: '1px solid #e2e5ec',
        },
        [
          el(
            'div',
            {
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              fontFamily: 'JetBrains Mono',
              fontSize: 18,
              fontWeight: 500,
              backgroundColor: '#111318',
              color: '#f8fafc',
              padding: '10px 18px',
              borderRadius: 10,
            },
            [
              el('span', { color: '#60a5fa' }, '$'),
              el('span', {}, INSTALL_CMD),
            ],
          ),
          el(
            'div',
            {
              fontFamily: 'JetBrains Mono',
              fontSize: 18,
              fontWeight: 500,
              color: '#64748b',
            },
            domainLabel,
          ),
        ],
      ),
    ],
  );
}

/** Render an Open Graph PNG image (1200x630) using Satori and Resvg. */
export async function renderOgPng(input: OgCardInput): Promise<Uint8Array> {
  const [baseFonts, cjkFonts] = await Promise.all([
    loadBaseFonts(),
    loadCjkFonts(collectCardText(input)),
  ]);
  const fonts = [...baseFonts, ...cjkFonts];
  const tree = buildOgTree(input);

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts,
  });

  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: OG_WIDTH },
  });
  return resvg.render().asPng();
}
