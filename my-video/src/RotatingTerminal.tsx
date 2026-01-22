import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";

export const RotatingTerminal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 回転アニメーション
  const rotation = interpolate(frame, [0, 150], [0, 360], {
    extrapolateRight: "clamp",
  });

  // スケールアニメーション（登場時）
  const scale = spring({
    frame,
    fps,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  // テキストの表示アニメーション
  const textOpacity = interpolate(frame, [30, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // タイピングエフェクト
  const text = "動画作成してるよ";
  const charsToShow = Math.floor(
    interpolate(frame, [40, 100], [0, text.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const displayText = text.slice(0, charsToShow);

  // カーソル点滅
  const cursorOpacity = Math.sin(frame * 0.3) > 0 ? 1 : 0;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#1a1a2e",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          transform: `rotate(${rotation}deg) scale(${scale})`,
          transformOrigin: "center center",
        }}
      >
        {/* ターミナルウィンドウ */}
        <div
          style={{
            width: 700,
            height: 450,
            backgroundColor: "#1e1e1e",
            borderRadius: 12,
            boxShadow: "0 25px 80px rgba(0, 0, 0, 0.5)",
            overflow: "hidden",
            border: "1px solid #333",
          }}
        >
          {/* タイトルバー */}
          <div
            style={{
              height: 32,
              backgroundColor: "#323232",
              display: "flex",
              alignItems: "center",
              padding: "0 12px",
              gap: 8,
            }}
          >
            {/* 信号ボタン */}
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#ff5f56",
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#ffbd2e",
              }}
            />
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: "#27ca3f",
              }}
            />
            <span
              style={{
                color: "#888",
                fontSize: 13,
                marginLeft: 60,
                fontFamily: "SF Mono, Monaco, monospace",
              }}
            >
              Terminal — zsh
            </span>
          </div>

          {/* ターミナル本体 */}
          <div
            style={{
              padding: 20,
              fontFamily: "SF Mono, Monaco, Menlo, monospace",
              fontSize: 18,
              color: "#00ff00",
              backgroundColor: "#000",
              height: "calc(100% - 32px)",
            }}
          >
            <div style={{ color: "#888", marginBottom: 8 }}>
              Last login: Thu Jan 22 10:00:00 on ttys000
            </div>
            <div style={{ display: "flex", marginBottom: 8 }}>
              <span style={{ color: "#00bcd4" }}>user@MacBook</span>
              <span style={{ color: "#fff" }}>:</span>
              <span style={{ color: "#4fc3f7" }}>~</span>
              <span style={{ color: "#fff" }}>$ </span>
              <span style={{ color: "#fff" }}>remotion render</span>
            </div>
            <div
              style={{
                marginTop: 20,
                opacity: textOpacity,
              }}
            >
              <span
                style={{
                  color: "#ffeb3b",
                  fontSize: 28,
                  fontWeight: "bold",
                  fontFamily: "Noto Sans JP, sans-serif",
                }}
              >
                {displayText}
              </span>
              <span
                style={{
                  color: "#fff",
                  opacity: cursorOpacity,
                  marginLeft: 2,
                }}
              >
                █
              </span>
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
