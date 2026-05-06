# Luna Remotion Demo — Seuil Cosmic

> Une composition Remotion qui展示了 le principe fondamental du rendu vidéo depuis React.

## Principe technique

```
Frame N → useCurrentFrame() → calcul du DOM → image PNG → ffmpeg → MP4
```

**La règle d'or:** chaque frame est calculée depuis le **frame number**, **jamais** depuis `Date.now()` ou `Math.random()` libre. Même frame = même rendu, toujours.

```tsx
const frame = useCurrentFrame();  // 0, 1, 2, 3...
const fps = 30;
const t = frame / fps;            // temps en secondes

// Interpolation: mapper un range vers un autre
const scale = interpolate(Math.sin(t), [-1, 1], [0.8, 1.2]);
```

## Commandes

```bash
npm install
npm start        # Studio (preview dans le navigateur)
npm run build   # Render la vidéo → out/seuil-cosmic.mp4
```

## Structure

```
src/
├── index.ts              # Entry point — registerRoot()
└── SeuilCosmic/
    └── index.ts          # Composition principale
```

## Ce que montre cette démo

- `useCurrentFrame()` / `useVideoConfig()` — les hooks de base
- `interpolate()` — mapper des valeurs d'un range vers un autre
- `AbsoluteFill` — composant qui remplit tout l'écran
- Calculs déterministes avec `Math.sin()` piloté par `t = frame / fps`
- Renders JSX natifs (div, style inline) — pas de CSS externe
- Étoiles, rayons, pulsation du seuil central, texte fade in/out

## Dépendances

- `remotion` — cœur du framework
- `@remotion/cli` — CLI (studio, render, preview)
- `ffmpeg` —必经之路 pour l'encodage final
