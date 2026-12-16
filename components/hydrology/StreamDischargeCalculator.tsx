"use client";

import { useState, type FormEvent } from "react";
import { calculateCatchmentAreaRatio, calculateFloatArea, calculateVelocityArea, calculateVolumetric, type DischargeResult } from "@/features/hydrology/domain/stream-discharge";
import { parseFiniteInput } from "@/features/hydrology/domain/validation";

type Method = "velocity-area" | "float-area" | "volumetric" | "catchment-ratio";
type Fields = Record<string, string>;
const initial: Fields = { channelWidth: "", width: "", depth: "", velocity: "", distance: "", time: "", area: "", coefficient: "0.8", volume: "", refQ: "", refArea: "", targetArea: "", exponent: "1" };
const methods: { id: Method; label: string }[] = [
  { id: "velocity-area", label: "Velocity–Area" }, { id: "float-area", label: "Float–Area" },
  { id: "volumetric", label: "Volumetric" }, { id: "catchment-ratio", label: "Catchment Area Ratio" },
];
const format = (value: number) => new Intl.NumberFormat("en", { maximumSignificantDigits: 6 }).format(value);

export default function StreamDischargeCalculator() {
  const [method, setMethod] = useState<Method>("velocity-area");
  const [fields, setFields] = useState(initial);
  const [result, setResult] = useState<(DischargeResult & { meanVelocityMPerS?: number; uncoveredWidthM?: number }) | null>(null);
  const [error, setError] = useState("");
  const update = (key: string, value: string) => setFields((current) => ({ ...current, [key]: value }));
  const number = (key: string, label: string) => parseFiniteInput(fields[key], label);
  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setResult(null);
    try {
      let calculated: typeof result;
      if (method === "velocity-area") {
        const input = { widthM: number("width", "Subsection width"), depthM: number("depth", "Mean depth"), velocityMPerS: number("velocity", "Mean velocity") };
        calculated = calculateVelocityArea({ subsections: [input], ...(fields.channelWidth.trim() ? { channelWidthM: number("channelWidth", "Channel width") } : {}) });
      } else if (method === "float-area") calculated = calculateFloatArea({ floatDistanceM: number("distance", "Float distance"), travelTimeS: number("time", "Travel time"), areaM2: number("area", "Cross-sectional area"), velocityCoefficient: fields.coefficient.trim() ? number("coefficient", "Velocity coefficient") : 0.8 });
      else if (method === "volumetric") calculated = calculateVolumetric({ volumeM3: number("volume", "Volume"), timeS: number("time", "Collection time") });
      else calculated = calculateCatchmentAreaRatio({ referenceDischargeM3PerS: number("refQ", "Reference discharge"), referenceAreaM2: number("refArea", "Reference catchment area"), targetAreaM2: number("targetArea", "Target catchment area"), exponent: fields.exponent.trim() ? number("exponent", "Exponent b") : 1 });
      setResult(calculated);
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Check the inputs and try again."); }
  }
  function reset() { setFields(initial); setResult(null); setError(""); }
  const field = (key: keyof typeof initial, label: string, unit: string, required = true) => <label key={key} className="block text-sm font-medium text-slate-700">{label} <span className="font-normal text-slate-500">({unit}){required ? " · required" : " · optional"}</span><input type="number" step="any" min="0" required={required} value={fields[key]} onChange={(e) => update(key, e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20" /></label>;
  return <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
    <header className="mb-7"><p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Hydrology · GIS tools</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Stream Discharge Calculator</h1><p className="mt-3 max-w-2xl text-slate-600">Calculate streamflow using field measurements or an area ratio estimate. Results use SI units.</p></header>
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
      <label htmlFor="method" className="mb-2 block text-sm font-semibold text-slate-800">Calculation method</label><select id="method" value={method} onChange={(e) => { setMethod(e.target.value as Method); setResult(null); setError(""); }} className="mb-6 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900">{methods.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}</select>
      <form onSubmit={calculate} className="space-y-5" noValidate><div className="grid gap-4 sm:grid-cols-2">
        {method === "velocity-area" && <>{field("width", "Measured subsection width", "m")}{field("depth", "Mean water depth", "m")}{field("velocity", "Mean subsection velocity", "m/s")}{field("channelWidth", "Total channel width", "m", false)}</>}
        {method === "float-area" && <>{field("distance", "Float travel distance", "m")}{field("time", "Travel time", "s")}{field("area", "Cross-sectional area", "m²")}{field("coefficient", "Velocity coefficient", "unitless", false)}</>}
        {method === "volumetric" && <>{field("volume", "Collected volume", "m³")}{field("time", "Collection time", "s")}</>}
        {method === "catchment-ratio" && <>{field("refQ", "Reference discharge", "m³/s")}{field("refArea", "Reference catchment area", "m²")}{field("targetArea", "Target catchment area", "m²")}{field("exponent", "Exponent b", "unitless", false)}</>}
      </div>
      <p className="text-sm text-slate-500">{method === "velocity-area" ? "One subsection is calculated per entry. Unmeasured channel width is excluded from discharge." : method === "float-area" ? "Mean velocity is estimated using the coefficient (default 0.8)." : method === "catchment-ratio" ? "Exponent b defaults to 1; select a value appropriate to your study." : "Use a measured volume and collection duration."}</p>
      <details className="rounded-lg border border-slate-200 px-4 py-3 text-sm text-slate-700"><summary className="cursor-pointer font-semibold">Method notes and limitations</summary><div className="mt-3 space-y-3"><p><strong>Velocity–Area:</strong> measure subsection width, mean depth, and mean velocity at a cross-section. Discharge is the sum of subsection area times mean velocity; mean depth represents each subsection. Only measured subsection area contributes. This form accepts one subsection per calculation.</p><p><strong>Float–Area:</strong> time a surface float over a measured distance and determine cross-sectional area. The entered coefficient converts surface velocity to an estimated mean velocity; 0.8 is a default assumption, not a site-specific calibration.</p><p><strong>Volumetric:</strong> collect a known volume for a measured duration. Suitable only where the flow can be captured completely and steadily during timing.</p><p><strong>Catchment Area Ratio:</strong> scale a gauged reference discharge by catchment area ratio raised to exponent b. This is an estimate and assumes the selected reference basin and exponent are appropriate; no regional exponent is prescribed.</p><p>All calculations use the entered SI units. Results depend on measurement quality and method assumptions; this tool does not apply additional correction factors.</p></div></details>
      <div className="flex flex-wrap gap-3"><button type="submit" className="rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2">Calculate</button><button type="button" onClick={reset} className="rounded-lg border border-slate-300 px-5 py-2.5 font-semibold text-slate-700 hover:bg-slate-50">Reset</button></div>
      </form>
      {error && <p role="alert" className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {result && <section aria-live="polite" className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-5"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg font-semibold text-slate-900">Discharge result</h2><span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase ${result.classification === "measured" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-900"}`}>{result.classification}</span></div><p className="mt-3 text-3xl font-bold text-teal-900">{format(result.dischargeM3PerS)} <span className="text-base font-medium">m³/s</span></p>{typeof result.meanVelocityMPerS === "number" && <p className="mt-2 text-sm text-slate-700">Mean velocity: {format(result.meanVelocityMPerS)} m/s</p>}{typeof result.uncoveredWidthM === "number" && result.uncoveredWidthM > 0 && <p role="status" className="mt-3 text-sm font-medium text-amber-900">{format(result.uncoveredWidthM)} m of channel width is unmeasured. Discharge is based only on measured subsection(s); no flow has been estimated for uncovered width.</p>}</section>}
    </section>
  </main>;
}

