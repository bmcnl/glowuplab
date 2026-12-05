import os
HERE=os.path.dirname(os.path.abspath(__file__))
t=open(os.path.join(HERE,'template.html'),encoding='utf-8').read()
def ic(d,w=20): return f'<svg width="{w}" height="{w}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{d}</svg>'
MARK='<svg width="44" height="26" viewBox="0 0 44 26" aria-hidden="true" fill="currentColor"><circle cx="11" cy="13" r="10"/><rect x="18" y="6" width="25" height="14" rx="7" transform="rotate(-20 30.5 13)"/></svg>'
PHONE='''<svg viewBox="0 0 600 720" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Exemple : la boutique Maison Lune affichée sur un téléphone posé sur une pierre">
      <defs>
        <filter id="stone" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="4" seed="11" result="n"/><feDiffuseLighting in="n" lighting-color="#ddd7cd" surfaceScale="2.4"><feDistantLight azimuth="225" elevation="50"/></feDiffuseLighting></filter>
        <filter id="blot" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .3  0 0 0 0 .27  0 0 0 -2.2 1.25"/></filter>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>
        <radialGradient id="vig" cx=".45" cy=".4" r=".8"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
        <linearGradient id="prod" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9d2b4"/><stop offset="1" stop-color="#c99b72"/></linearGradient>
        <linearGradient id="jar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2a2a"/><stop offset=".4" stop-color="#4a4a48"/><stop offset="1" stop-color="#1a1a1a"/></linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/></linearGradient>
      </defs>
      <rect width="600" height="720" fill="#bdb7ad"/>
      <rect width="600" height="720" filter="url(#stone)" opacity=".85"/>
      <rect width="600" height="720" filter="url(#blot)"/>
      <rect width="600" height="720" fill="url(#vig)"/>
      <g transform="translate(330 360) rotate(-30)">
        <rect x="-150" y="-300" width="320" height="640" rx="52" fill="#000" opacity=".55" filter="url(#soft)" transform="translate(34 30)"/>
        <rect x="-160" y="-320" width="320" height="640" rx="50" fill="#0b0b0b"/>
        <rect x="-157" y="-317" width="314" height="634" rx="47" fill="none" stroke="#3a3a3a" stroke-width="2"/>
        <rect x="-146" y="-306" width="292" height="612" rx="38" fill="#f7f6f3"/>
        <rect x="-38" y="-294" width="76" height="20" rx="10" fill="#0b0b0b"/>
        <text x="-124" y="-238" font-family="Schibsted Grotesk, Arial, sans-serif" font-size="17" font-weight="600" letter-spacing="-.5" fill="#111">Maison Lune</text>
        <circle cx="112" cy="-244" r="13" fill="#111"/><rect x="105" y="-249" width="14" height="10" rx="2" fill="none" stroke="#fff" stroke-width="1.6"/>
        <rect x="-124" y="-214" width="248" height="236" rx="22" fill="url(#prod)"/>
        <ellipse cx="0" cy="-8" rx="74" ry="10" fill="#000" opacity=".15"/>
        <path d="M-52 -118h104v108c0 9-23 14-52 14s-52-5-52-14z" fill="url(#jar)"/>
        <ellipse cx="0" cy="-118" rx="52" ry="11" fill="#5a5a57"/><ellipse cx="0" cy="-118" rx="44" ry="8" fill="#efe6d6"/>
        <rect x="-1.5" y="-138" width="3" height="18" rx="1.5" fill="#222"/>
        <rect x="-30" y="-78" width="60" height="34" rx="4" fill="#efe9df"/>
        <rect x="-20" y="-68" width="40" height="3" rx="1.5" fill="#8a8072"/><rect x="-14" y="-60" width="28" height="3" rx="1.5" fill="#b3a998"/>
        <rect x="-124" y="-214" width="248" height="236" rx="22" fill="url(#glass)"/>
        <text x="-124" y="58" font-family="Schibsted Grotesk, Arial, sans-serif" font-size="12" font-weight="500" fill="#7a7975">Collection automne</text>
        <text x="-124" y="86" font-family="Schibsted Grotesk, Arial, sans-serif" font-size="24" font-weight="600" letter-spacing="-.8" fill="#111">Bougie Figue noire</text>
        <g font-family="Schibsted Grotesk, Arial, sans-serif" font-size="14" font-weight="500" fill="#111">
          <circle cx="-110" cy="120" r="13" fill="#111"/><path d="M-115 120l3.5 3.5 6.5-7" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><text x="-88" y="125">Cire végétale</text>
          <circle cx="-110" cy="154" r="13" fill="#111"/><path d="M-115 154l3.5 3.5 6.5-7" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><text x="-88" y="159">Coulée à la main</text>
          <circle cx="-110" cy="188" r="13" fill="#111"/><path d="M-115 188l3.5 3.5 6.5-7" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><text x="-88" y="193">3 parfums disponibles</text>
        </g>
        <rect x="-124" y="222" width="248" height="48" rx="24" fill="#111"/>
        <text x="0" y="251" text-anchor="middle" font-family="Schibsted Grotesk, Arial, sans-serif" font-size="15" font-weight="500" fill="#fff">Ajouter au panier</text>
        <rect x="-50" y="288" width="100" height="5" rx="2.5" fill="#111"/>
        <path d="M-146 -306h120l-210 612h0z" fill="#fff" opacity=".06"/>
      </g>
    </svg>'''
rep={
'{{X}}':'<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
'{{MARK}}':MARK,
'{{MARKBIG}}':MARK.replace('width="44" height="26"','class="mark-big" width="72" height="43"'),
'{{ARROWUP}}':'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 13L3 3M3 10V3h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
'{{STAR}}':'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5v13M2.4 4.75l11.2 6.5M2.4 11.25l11.2-6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
'{{PLUSDOT}}':'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
'{{NEXT}}':'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
'{{PREV}}':'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
'{{NEXTBIG}}':'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
'{{PLUS}}':'<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
'{{PLUS14}}':'<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v12M2 8h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
'{{TICK}}':'<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
'{{I_DOC}}':ic('<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>'),
'{{I_USER}}':ic('<circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>'),
'{{I_LAYOUT}}':ic('<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M9.5 9.5v10"/>'),
'{{I_PHONE}}':ic('<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'),
'{{I_SEARCH}}':ic('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
'{{I_PEN}}':ic('<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 013 3L8 18.5z"/><path d="M13.5 7l3 3"/>'),
'{{I_CAL}}':ic('<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
'{{I_KEY}}':ic('<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3M16.5 6.5l2.5 2.5M14 9l2 2"/>'),
'{{FIGS}}':open(os.path.join(HERE,'figs.html'),encoding='utf-8').read(),
'{{PHONE}}':PHONE,
}
for k,v in rep.items():
    if (k.startswith('{{I_') or k in ('{{PHONE}}','{{X}}')) and k not in t: continue
    assert k in t,k; t=t.replace(k,v)
assert '{{' not in t
open(os.path.join(HERE,'..','index.html'),'w',encoding='utf-8').write(t); print(len(t))
