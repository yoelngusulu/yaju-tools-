"use client";

import { useState } from "react";
import { LocateFixed } from "lucide-react";

type Props = {
  onLocation: (latitude: number, longitude: number) => void;
  label?: string;
};

/** Reads the device position once (WGS 84). No tracking and no elevation. */
export default function MyLocationButton({ onLocation, label = "My location" }: Props) {
  const [locating, setLocating] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const locate = () => {
    setNote(null);
    setError(null);
    if (!navigator.geolocation) {
      setError("This browser cannot provide your location.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        onLocation(Number(coords.latitude.toFixed(6)), Number(coords.longitude.toFixed(6)));
        setNote(`Added your location (WGS 84). Accuracy: about ${Math.round(coords.accuracy)} m.`);
      },
      (failure) => {
        setLocating(false);
        setError(
          failure.code === failure.PERMISSION_DENIED
            ? "Location permission was denied. Allow it in your browser settings."
            : "Your location could not be determined. Please try again.",
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  };

  return (
    <div>
      <button
        type="button"
        onClick={locate}
        disabled={locating}
        className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-blue-400 disabled:cursor-wait disabled:opacity-60"
      >
        <LocateFixed size={16} />
        {locating ? "Finding location…" : label}
      </button>
      {note && <p role="status" className="mt-2 text-xs text-gray-600">{note}</p>}
      {error && <p role="alert" className="mt-2 text-xs text-red-700">{error}</p>}
    </div>
  );
}
