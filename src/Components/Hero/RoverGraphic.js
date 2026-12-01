import { useEffect, useRef } from "react";

/*
 * Side view of a six-wheel rocker-bogie rover driving over uneven ground.
 * Wheel heights follow the terrain; the bogie, rocker and chassis are solved
 * from the wheel positions on every frame.
 */

const WHEEL_R = 44;
const WHEEL_X = { rear: 120, middle: 325, front: 505 };

// A flat stretch plus two obstacles, repeating every PERIOD units.
const PERIOD = 900;
const bump = (x, centre, width, height) => {
  const d = Math.abs(x - centre) / width;
  return d < 1 ? height * 0.5 * (1 + Math.cos(Math.PI * d)) : 0;
};
const ground = (x) => {
  const u = ((x % PERIOD) + PERIOD) % PERIOD;
  return 430 - bump(u, 230, 130, 42) - bump(u, 640, 90, 26);
};

// Height of a wheel centre: the lowest it can sit without cutting into terrain.
const wheelY = (x, travel) => {
  let y = Infinity;
  for (let dx = -WHEEL_R; dx <= WHEEL_R; dx += 4) {
    const rise = Math.sqrt(WHEEL_R * WHEEL_R - dx * dx);
    y = Math.min(y, ground(x + dx + travel) - rise);
  }
  return y;
};

const deg = (rad) => (rad * 180) / Math.PI;

// Point part-way from a to b, raised perpendicular to that line.
const raised = (a, b, t, lift) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  return {
    x: a.x + dx * t + (dy / len) * lift,
    y: a.y + dy * t - (dx / len) * lift,
  };
};

// Rocker angle on flat ground, where the chassis sits level.
const ROCKER_REST = Math.atan2(-78, (WHEEL_X.middle + WHEEL_X.front) / 2 - WHEEL_X.rear);

const solve = (travel) => {
  const wheel = (x) => ({ x, y: wheelY(x, travel) });
  const rear = wheel(WHEEL_X.rear);
  const middle = wheel(WHEEL_X.middle);
  const front = wheel(WHEEL_X.front);
  const bogie = raised(middle, front, 0.5, 78);
  const pivot = raised(rear, bogie, 0.58, 62);
  const rockerAngle = Math.atan2(bogie.y - rear.y, bogie.x - rear.x);
  const bogieAngle = Math.atan2(front.y - middle.y, front.x - middle.x);

  let terrain = "";
  for (let x = 0; x <= 640; x += 8) {
    terrain += `${x ? "L" : "M"}${x} ${ground(x + travel).toFixed(1)}`;
  }

  return { rear, middle, front, bogie, pivot, rockerAngle, bogieAngle, terrain };
};

const points = (...list) => list.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

function Wheel({ innerRef }) {
  return (
    <g ref={innerRef}>
      <circle r={WHEEL_R} className="tyre" />
      <circle r={WHEEL_R - 3} className="tread" />
      <circle r={WHEEL_R - 12} />
      <g className="spokes">
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} d="M0 -9 Q 12 -20 0 -32" transform={`rotate(${a})`} />
        ))}
      </g>
      <circle r="9" className="hub" />
    </g>
  );
}

export default function RoverGraphic() {
  const svgRef = useRef(null);
  const parts = useRef({});
  const set = (name) => (node) => {
    parts.current[name] = node;
  };

  useEffect(() => {
    const draw = (travel) => {
      const p = parts.current;
      const s = solve(travel);
      const spin = deg(travel / WHEEL_R) % 360;

      ["rear", "middle", "front"].forEach((name) => {
        const { x, y } = s[name];
        p[name].setAttribute("transform", `translate(${x} ${y})`);
        p[name].querySelector(".spokes").setAttribute("transform", `rotate(${spin})`);
        p[name].querySelector(".tread").setAttribute("transform", `rotate(${spin})`);
      });
      p.terrain.setAttribute("d", s.terrain);
      p.bogieLink.setAttribute("points", points(s.middle, s.bogie, s.front));
      p.rockerLink.setAttribute("points", points(s.rear, s.pivot, s.bogie));
      p.bogieJoint.setAttribute("transform", `translate(${s.bogie.x} ${s.bogie.y})`);
      p.pivotJoint.setAttribute("transform", `translate(${s.pivot.x} ${s.pivot.y})`);

      // The chassis takes a damped share of the rocker's tilt.
      const rocker = deg(s.rockerAngle - ROCKER_REST);
      const pitch = rocker * 0.45;
      p.chassis.setAttribute(
        "transform",
        `translate(${s.pivot.x} ${s.pivot.y}) rotate(${pitch})`
      );

    };

    const start = 120;
    draw(start);

    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (still || !window.IntersectionObserver) return undefined;

    let frame = 0;
    let last = null;
    let travel = start;
    const tick = (now) => {
      if (last !== null) travel += Math.min(now - last, 50) * 0.06;
      last = now;
      draw(travel);
      frame = requestAnimationFrame(tick);
    };

    // Only animate while the drawing is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = null;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(svgRef.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="rover"
      viewBox="0 30 640 440"
      role="img"
      aria-label="Animated side view of a rocker-bogie rover driving over uneven ground"
    >
      <path ref={set("terrain")} className="terrain" />

      <g ref={set("chassis")} className="chassis">
        <path d="M-150 -92 H 118 L 140 -62 L 122 -30 H -150 Z" className="body" />
        <path d="M-150 -61 H 140" className="thin" />
        <path d="M-132 -92 V -146 H -22 V -92 M-132 -119 H -22 M-77 -146 V -92" />
        <path d="M62 -92 V -176" />
        <rect x="42" y="-200" width="52" height="24" rx="3" className="body" />
        <circle cx="82" cy="-188" r="6" />
        <path d="M0 -30 V 0" />
      </g>

      <polyline ref={set("rockerLink")} className="link" />
      <polyline ref={set("bogieLink")} className="link" />

      <Wheel innerRef={set("rear")} />
      <Wheel innerRef={set("middle")} />
      <Wheel innerRef={set("front")} />

      <g ref={set("bogieJoint")} className="joint">
        <circle r="10" />
        <circle r="3" />
      </g>
      <g ref={set("pivotJoint")} className="joint">
        <circle r="13" />
        <circle r="4" />
      </g>

    </svg>
  );
}
