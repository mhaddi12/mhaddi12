"use client";

export default function PrintButton() {
  return <button type="button" className="cv-button cv-button-primary" onClick={() => window.print()}>Print or save PDF</button>;
}
