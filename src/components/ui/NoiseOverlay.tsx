/**
 * Feine Korntextur über der gesamten Seite – erzeugt die kinoreife Tiefe der
 * Keyvisuals, ohne dass jede Section einzeln einen Hintergrund pflegen muss.
 */
export function NoiseOverlay() {
  return <div aria-hidden="true" className="bg-noise" />;
}
