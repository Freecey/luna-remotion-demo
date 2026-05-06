import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

/**
 * Seuil Cosmic — une composition Remotion
 *
 * Principe: chaque frame est calculée depuis le temps (frame number),
 * pas depuis Date.now(). Tout est déterministe.
 *
 * Les valeurs changent parce que le frame number change,
 * pas parce que le temps réel change.
 */

const COLORS = {
  void: "#0a0a12",
  cosmic: "#6366f1",
  threshold: "#a78bfa",
  light: "#f0abfc",
  star: "#fef3c7",
};

export const SeuilCosmic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Temps en secondes (pas en ms, pas en Date.now())
  const t = frame / fps;

  // Fonctions de mouvement — tout dépend de `frame`, jamais de `Date`
  const particleCount = 80;
  const particles = Array.from({ length: particleCount }, (_, i) => {
    const seed = i * 137.508; // angle d'or pour distribution uniforme
    const baseX = ((seed * 2.3) % 1) * width;
    const baseY = ((seed * 1.9) % 1) * height;
    const speed = 0.3 + ((seed * 7) % 1) * 0.7;

    return {
      x: baseX,
      y: baseY + Math.sin(t * speed + seed) * 60,
      size: 1 + ((seed * 3) % 1) * 2,
      opacity: 0.3 + ((seed * 11) % 1) * 0.7,
    };
  });

  // Seuil central — pulsation
  const thresholdScale = 1 + interpolate(
    Math.sin(t * 0.8),
    [-1, 1],
    [0, 0.3]
  );

  const thresholdOpacity = interpolate(
    Math.sin(t * 0.5),
    [-1, 1],
    [0.4, 1]
  );

  // Rayons qui emanent du seuil
  const rays = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const rayLength = interpolate(
      Math.sin(t * 0.3 + i),
      [-1, 1],
      [80, 180]
    );
    const rayOpacity = interpolate(
      Math.sin(t * 0.5 + i * 0.7),
      [-1, 1],
      [0.1, 0.4]
    );
    return { angle, rayLength, rayOpacity };
  });

  // Texte fade in
  const textOpacity = interpolate(frame, [0, 30, 150, 180], [0, 1, 1, 0]);
  const textTranslateY = interpolate(frame, [0, 30], [20, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.void,
        overflow: "hidden",
      }}
    >
      {/* Étoiles de fond */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            backgroundColor: COLORS.star,
            opacity: p.opacity * (0.5 + 0.5 * Math.sin(t * 2 + i)),
          }}
        />
      ))}

      {/* Rayons emanents */}
      <div
        style={{
          position: "absolute",
          left: width / 2,
          top: height / 2,
          transform: "translate(-50%, -50%)",
        }}
      >
        {rays.map((ray, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: 2,
              height: ray.rayLength,
              backgroundColor: COLORS.threshold,
              opacity: ray.rayOpacity,
              transformOrigin: "bottom center",
              transform: `translate(-50%, -100%) rotate(${ray.angle}rad)`,
              borderRadius: 1,
            }}
          />
        ))}
      </div>

      {/* Seuil central */}
      <div
        style={{
          position: "absolute",
          left: width / 2,
          top: height / 2,
          transform: `translate(-50%, -50%) scale(${thresholdScale})`,
          opacity: thresholdOpacity,
        }}
      >
        {/* Cercle exterieur */}
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            border: `2px solid ${COLORS.threshold}`,
            backgroundColor: "transparent",
          }}
        />
        {/* Cercle interieur */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 60,
            height: 60,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${COLORS.light}40, transparent)`,
          }}
        />
        {/* Point central */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 16,
            height: 16,
            borderRadius: "50%",
            backgroundColor: COLORS.light,
            boxShadow: `0 0 30px ${COLORS.light}, 0 0 60px ${COLORS.cosmic}`,
          }}
        />
      </div>

      {/* Texte */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Georgia, serif",
          fontSize: 48,
          color: COLORS.threshold,
          opacity: textOpacity,
          transform: `translateY(${textTranslateY}px)`,
          textShadow: `0 0 20px ${COLORS.cosmic}`,
          letterSpacing: "0.2em",
        }}
      >
        un seuil
      </div>

      {/* Sous-titre */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "Georgia, serif",
          fontSize: 18,
          color: COLORS.star,
          opacity: textOpacity * 0.6,
          letterSpacing: "0.3em",
        }}
      >
        entre lumière et ombre
      </div>
    </AbsoluteFill>
  );
};
