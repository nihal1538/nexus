import { useEffect, useRef, useState, useMemo } from "react";
import Globe from "react-globe.gl";

/**
 * Interactive 3D Spinning Globe styled in warm parchment/sepia and espresso tones
 * to blend seamlessly into the vintage coastal editorial aesthetic.
 */
export default function Globe3DView({ destinations = [], selectedIndex = 0, onSelectIndex }) {
  const globeRef = useRef(null);
  const containerRef = useRef(null);
  const [size, setSize] = useState({ width: 520, height: 370 });

  const selectedDest = destinations[selectedIndex] || destinations[0];

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const w = Math.max(280, el.clientWidth);
      const h = el.clientWidth < 500 ? 310 : 370;
      setSize({ width: w, height: h });
    };
    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || !selectedDest?.coordinates) return;

    globe.pointOfView(
      {
        lat: selectedDest.coordinates.lat,
        lng: selectedDest.coordinates.lng,
        altitude: 1.85,
      },
      900
    );
  }, [selectedDest]);

  const pointsData = useMemo(
    () =>
      destinations.map((d, idx) => ({
        ...d,
        idx,
        lat: d.coordinates.lat,
        lng: d.coordinates.lng,
        color: idx === selectedIndex ? "#4A3B2C" : d.pinColor || "#8C735B",
        altitude: idx === selectedIndex ? 0.24 : 0.1,
        radius: idx === selectedIndex ? 0.68 : 0.44,
      })),
    [destinations, selectedIndex]
  );

  const ringsData = useMemo(() => {
    if (!selectedDest?.coordinates) return [];
    return [
      {
        lat: selectedDest.coordinates.lat,
        lng: selectedDest.coordinates.lng,
        maxR: 6,
        propagationSpeed: 2.0,
        repeatPeriod: 1150,
        color: "#8C735B",
      },
    ];
  }, [selectedDest]);

  const arcsData = useMemo(
    () =>
      destinations.map((d, idx) => {
        const origin = d.originCoordinates || { lat: 28.6139, lng: 77.209 };
        const isSelected = idx === selectedIndex;
        return {
          startLat: origin.lat,
          startLng: origin.lng,
          endLat: d.coordinates.lat,
          endLng: d.coordinates.lng,
          color: isSelected
            ? ["#8C735B", "#382B1E"]
            : ["rgba(140,115,91,0.35)", "rgba(74,59,44,0.35)"],
          stroke: isSelected ? 1.15 : 0.45,
          dashAnimateTime: isSelected ? 1600 : 3200,
        };
      }),
    [destinations, selectedIndex]
  );

  const handleGlobeReady = () => {
    const globe = globeRef.current;
    if (!globe) return;

    const renderer = globe.renderer?.();
    if (renderer) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    }

    const controls = globe.controls?.();
    if (controls) {
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.45;
      controls.enableZoom = true;
    }

    if (selectedDest?.coordinates) {
      globe.pointOfView(
        {
          lat: selectedDest.coordinates.lat,
          lng: selectedDest.coordinates.lng,
          altitude: 1.85,
        },
        900
      );
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full flex items-center justify-center overflow-hidden [filter:sepia(0.45)_contrast(0.95)_brightness(1.03)]"
    >
      <Globe
        ref={globeRef}
        width={size.width}
        height={size.height}
        rendererConfig={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        backgroundColor="rgba(0,0,0,0)"
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
        atmosphereColor="#D6C8B8"
        atmosphereAltitude={0.14}
        onGlobeReady={handleGlobeReady}
        pointsData={pointsData}
        pointLat="lat"
        pointLng="lng"
        pointColor="color"
        pointAltitude="altitude"
        pointRadius="radius"
        pointLabel={(d) =>
          `<div style="background:#FAF6F0;color:#382B1E;padding:6px 10px;border-radius:10px;border:1px solid #D6C8B8;font-family:Montserrat,sans-serif;font-size:11px;"><strong>#${d.idx + 1} ${d.name}</strong> • ${d.harmonyScore}% Harmony</div>`
        }
        onPointClick={(pt) => {
          if (typeof pt.idx === "number" && onSelectIndex) {
            onSelectIndex(pt.idx);
          }
        }}
        labelsData={pointsData}
        labelLat="lat"
        labelLng="lng"
        labelText="name"
        labelSize={(d) => (d.idx === selectedIndex ? 1.65 : 1.1)}
        labelDotRadius={(d) => (d.idx === selectedIndex ? 0.55 : 0.35)}
        labelColor={(d) => (d.idx === selectedIndex ? "#382B1E" : "#4A3B2C")}
        labelResolution={1}
        onLabelClick={(lbl) => {
          if (typeof lbl.idx === "number" && onSelectIndex) {
            onSelectIndex(lbl.idx);
          }
        }}
        ringsData={ringsData}
        ringColor="color"
        ringMaxRadius="maxR"
        ringPropagationSpeed="propagationSpeed"
        ringRepeatPeriod="repeatPeriod"
        arcsData={arcsData}
        arcColor="color"
        arcStroke="stroke"
        arcDashLength={0.45}
        arcDashGap={0.22}
        arcDashAnimateTime="dashAnimateTime"
      />
    </div>
  );
}
