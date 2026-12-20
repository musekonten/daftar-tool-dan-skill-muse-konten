// Contoh Remotion: judul kinetik vertikal 1080x1920.
// Pakai di proyek Remotion: npx create-video@latest
// Render: npx remotion render src/index.ts JudulKinetik out/video.mp4
import React from "react";
import {
  AbsoluteFill,
  Composition,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const JudulKinetik: React.FC<{judul: string; subjudul: string}> = ({
  judul,
  subjudul,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const masuk = spring({frame, fps, config: {damping: 14}});
  const y = interpolate(masuk, [0, 1], [120, 0]);
  const opacitySub = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#17122B",
        justifyContent: "center",
        alignItems: "center",
        padding: 80,
        fontFamily: "sans-serif",
        textAlign: "center",
      }}
    >
      <div
        style={{
          transform: `translateY(${y}px) scale(${masuk})`,
          color: "#FFFFFF",
          fontSize: 110,
          fontWeight: 800,
          lineHeight: 1.1,
        }}
      >
        {judul}
      </div>
      <div
        style={{
          opacity: opacitySub,
          color: "#CDBCEC",
          fontSize: 48,
          marginTop: 40,
        }}
      >
        {subjudul}
      </div>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="JudulKinetik"
    component={JudulKinetik}
    durationInFrames={150} // 5 detik @30fps
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{
      judul: "Video pertamamu sepi itu normal",
      subjudul: "Yang penting lanjut.",
    }}
  />
);
