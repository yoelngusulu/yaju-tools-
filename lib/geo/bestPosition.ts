export const TARGET_ACCURACY_M = 30;
const MAX_WAIT_MS = 20000;

/**
 * Listens to the device position for a few seconds and returns the most accurate
 * reading (WGS 84). Stops as soon as the target accuracy is reached; no tracking
 * continues afterwards.
 */
export function getBestPosition(onProgress?: (accuracyM: number) => void): Promise<GeolocationCoordinates> {
  return new Promise((resolve, reject) => {
    let best: GeolocationCoordinates | null = null;
    let done = false;

    const finish = (failure?: GeolocationPositionError) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      navigator.geolocation.clearWatch(watchId);
      if (best) resolve(best);
      else reject(failure);
    };

    const timer = setTimeout(() => finish(), MAX_WAIT_MS);
    const watchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        if (done) return;
        if (!best || coords.accuracy < best.accuracy) best = coords;
        onProgress?.(best.accuracy);
        if (best.accuracy <= TARGET_ACCURACY_M) finish();
      },
      (failure) => {
        // Temporary failures are retried by the browser until the time limit.
        if (failure.code === failure.PERMISSION_DENIED) finish(failure);
      },
      { enableHighAccuracy: true, timeout: MAX_WAIT_MS, maximumAge: 0 },
    );
  });
}

export function accuracyMessage(accuracyM: number): string {
  const metres = Math.round(accuracyM);
  return accuracyM <= TARGET_ACCURACY_M
    ? `Accuracy: about ${metres} m.`
    : `Low accuracy: about ${metres} m. Use a phone with GPS outdoors, or correct the point manually.`;
}
