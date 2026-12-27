import type { Map as LeafletMap } from "leaflet";

/** North arrow and metric scale bar. Web maps here are always drawn north-up. */
export function addNorthArrowAndScale(L: typeof import("leaflet"), map: LeafletMap) {
  const north = new L.Control({ position: "topright" });
  north.onAdd = () => {
    const box = L.DomUtil.create("div");
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", "North is up");
    box.style.cssText = "background:#fff;border-radius:8px;box-shadow:0 1px 4px rgba(0,0,0,.35);padding:4px 6px;line-height:0";
    box.innerHTML =
      '<svg width="26" height="40" viewBox="0 0 26 40"><text x="13" y="11" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">N</text><path d="M13 14 L22 38 L13 32 Z" fill="#0f172a"/><path d="M13 14 L4 38 L13 32 Z" fill="#fff" stroke="#0f172a"/></svg>';
    return box;
  };
  north.addTo(map);
  L.control.scale({ position: "bottomleft", imperial: false }).addTo(map);
}
