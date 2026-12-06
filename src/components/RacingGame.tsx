import { useEffect, useRef, useState } from "react";

type Keys = Record<string, boolean>;

export function RacingGame({ language }: { language: "zh" | "en" }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keysRef = useRef<Keys>({});
  const [focused, setFocused] = useState(false);
  const copy =
    language === "zh"
      ? { score: "圈速", ready: "点击赛道开始", controls: "键盘方向键控制 · 重置键", best: "最佳" }
      : {
          score: "LAP TIME",
          ready: "CLICK TRACK TO DRIVE",
          controls: "WASD TO DRIVE · R TO RESET",
          best: "BEST",
        };

  const touchKey = (key: "w" | "a" | "s" | "d", pressed: boolean) => {
    keysRef.current[key] = pressed;
    if (pressed) setFocused(true);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let start = performance.now();
    let best: number | null = null;
    let completed = false;
    const car = { x: 170, y: 230, angle: -Math.PI / 2, speed: 0 };

    const reset = () => {
      car.x = 170;
      car.y = 230;
      car.angle = -Math.PI / 2;
      car.speed = 0;
      start = performance.now();
      completed = false;
    };

    const down = (event: KeyboardEvent) => {
      if (!focused) return;
      const key = event.key.toLowerCase();
      if (["w", "a", "s", "d", "r"].includes(key)) event.preventDefault();
      keysRef.current[key] = true;
      if (key === "r") reset();
    };
    const up = (event: KeyboardEvent) => {
      keysRef.current[event.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);

    const draw = (time: number) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const keys = keysRef.current;
      if (keys.w) car.speed = Math.min(car.speed + 0.09, 3.8);
      if (keys.s) car.speed = Math.max(car.speed - 0.08, -1.8);
      if (!keys.w && !keys.s) car.speed *= 0.965;
      if (Math.abs(car.speed) > 0.1) {
        const turn = 0.047 * (car.speed >= 0 ? 1 : -1);
        if (keys.a) car.angle -= turn;
        if (keys.d) car.angle += turn;
      }
      car.x += Math.cos(car.angle) * car.speed;
      car.y += Math.sin(car.angle) * car.speed;

      const scaleX = width / 800;
      const scaleY = height / 430;
      const x = car.x * scaleX;
      const y = car.y * scaleY;
      const outer = x > 70 * scaleX && x < 730 * scaleX && y > 45 * scaleY && y < 385 * scaleY;
      const inner = x > 235 * scaleX && x < 565 * scaleX && y > 140 * scaleY && y < 290 * scaleY;
      if (!outer || inner) {
        car.speed *= 0.88;
        car.x = Math.max(78, Math.min(722, car.x));
        car.y = Math.max(53, Math.min(377, car.y));
      }
      if (car.y < 105 && car.x > 385 && car.x < 455 && !completed) {
        const lap = (time - start) / 1000;
        if (lap > 3) {
          best = best === null ? lap : Math.min(best, lap);
          completed = true;
          setTimeout(() => {
            start = performance.now();
            completed = false;
          }, 900);
        }
      }

      ctx.fillStyle = "#f3dc76";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#f8e799";
      for (let i = 0; i < width; i += 32) {
        for (let j = 0; j < height; j += 32)
          if (((i + j) / 32) % 2 === 0) ctx.fillRect(i, j, 32, 32);
      }

      ctx.lineWidth = 86 * Math.min(scaleX, scaleY);
      ctx.strokeStyle = "#31343b";
      ctx.beginPath();
      ctx.roundRect(
        115 * scaleX,
        85 * scaleY,
        570 * scaleX,
        260 * scaleY,
        110 * Math.min(scaleX, scaleY),
      );
      ctx.stroke();
      ctx.setLineDash([18, 18]);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#f7eaa9";
      ctx.stroke();
      ctx.setLineDash([]);

      const finishX = 420 * scaleX;
      for (let row = 0; row < 6; row++) {
        for (let col = 0; col < 4; col++) {
          ctx.fillStyle = (row + col) % 2 ? "#fff" : "#111";
          ctx.fillRect(finishX + col * 7 - 14, 43 * scaleY + row * 8, 7, 8);
        }
      }

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(car.angle);
      ctx.fillStyle = "#ff6656";
      ctx.fillRect(-14, -8, 28, 16);
      ctx.fillStyle = "#183a75";
      ctx.fillRect(-4, -6, 9, 12);
      ctx.fillStyle = "#121212";
      ctx.fillRect(-10, -11, 7, 4);
      ctx.fillRect(6, -11, 7, 4);
      ctx.fillRect(-10, 7, 7, 4);
      ctx.fillRect(6, 7, 7, 4);
      ctx.restore();

      ctx.fillStyle = "rgba(18, 22, 29, .86)";
      ctx.fillRect(18, 16, 155, 50);
      ctx.fillStyle = "#fff";
      ctx.font = "700 11px monospace";
      ctx.fillText(copy.score, 31, 35);
      ctx.fillStyle = "#ffd544";
      ctx.font = "700 17px monospace";
      const unit = language === "zh" ? "秒" : "s";
      ctx.fillText(`${((time - start) / 1000).toFixed(1)}${unit}`, 31, 56);
      if (best) {
        ctx.fillStyle = "#fff";
        ctx.font = "700 10px monospace";
        ctx.fillText(`${copy.best} ${best.toFixed(1)}${unit}`, 92, 55);
      }
      if (!focused) {
        ctx.fillStyle = "rgba(10, 20, 30, .62)";
        ctx.fillRect(0, 0, width, height);
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.font = "700 16px monospace";
        ctx.fillText(copy.ready, width / 2, height / 2);
        ctx.textAlign = "left";
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, [copy.best, copy.ready, copy.score, focused, language]);

  return (
    <div className={`game-shell ${focused ? "is-focused" : ""}`}>
      <canvas
        ref={canvasRef}
        tabIndex={0}
        onClick={() => setFocused(true)}
        onFocus={() => setFocused(true)}
        aria-label={copy.controls}
      />
      <div className="game-footer">
        <span className="game-dot" />
        <span>{copy.controls}</span>
        <button onClick={() => canvasRef.current?.focus()}>
          {language === "zh" ? "进入赛道" : "Enter track"}
        </button>
      </div>
      <div
        className="mobile-controls"
        aria-label={language === "zh" ? "赛车触控方向键" : "Touch driving controls"}
      >
        {[
          {
            key: "w",
            label: "↑",
            className: "up",
            name: language === "zh" ? "前进" : "Accelerate",
          },
          {
            key: "a",
            label: "←",
            className: "left",
            name: language === "zh" ? "左转" : "Turn left",
          },
          { key: "s", label: "↓", className: "down", name: language === "zh" ? "后退" : "Reverse" },
          {
            key: "d",
            label: "→",
            className: "right",
            name: language === "zh" ? "右转" : "Turn right",
          },
        ].map((control) => (
          <button
            className={control.className}
            key={control.key}
            aria-label={control.name}
            onPointerDown={(event) => {
              event.preventDefault();
              touchKey(control.key as "w" | "a" | "s" | "d", true);
            }}
            onPointerUp={() => touchKey(control.key as "w" | "a" | "s" | "d", false)}
            onPointerCancel={() => touchKey(control.key as "w" | "a" | "s" | "d", false)}
            onPointerLeave={() => touchKey(control.key as "w" | "a" | "s" | "d", false)}
          >
            {control.label}
          </button>
        ))}
      </div>
    </div>
  );
}
