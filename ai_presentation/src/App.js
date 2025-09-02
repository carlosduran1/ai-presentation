import React, { useState } from "react";

// SLIDES PRINCIPALES
const slides = [
  {
    title: "Sistema fácil para contactar gente",
    bullets: [
      "Sistema automático con IA para mensajes personalizados a muchas personas",
      "Usa información pública (LinkedIn, páginas de empresas)",
      "Une búsqueda, personalización con IA y envío automático de correos"
    ]
  },
  {
    title: "Automatización de incorporación y admisión de clientes",
    bullets: [
      "Automatiza la incorporación después de cerrar un trato",
      "Recopila información con formularios inteligentes",
      "Activa correos de bienvenida e integra con CRMs y proyectos"
    ]
  },
  {
    title: "Automatizaciones de CRM",
    bullets: [
      "Califica clientes según industria, presupuesto y compromiso",
      "Enriquece datos con perfiles públicos o APIs",
      "Actualiza CRM con información priorizada"
    ]
  },
  {
    title: "Automatización de Ventas y Seguimiento",
    bullets: [
      "Mueve ventas automáticamente según actividad o tiempo",
      "Envía correos de seguimiento y recordatorios",
      "Actualiza CRM mostrando el progreso"
    ]
  }
];

export default function App() {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((i) => (i + 1) % slides.length);
  const prevSlide = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  return (
    <div
      style={{
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#0A0A23",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "2rem"
      }}
    >
      <h1 style={{ fontSize: "2rem", color: "#00E6A8" }}>
        {slides[index].title}
      </h1>
      <ul style={{ textAlign: "left", maxWidth: "600px" }}>
        {slides[index].bullets.map((b, i) => (
          <li key={i} style={{ marginBottom: "0.5rem" }}>
            {b}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: "2rem" }}>
        <button onClick={prevSlide} style={buttonStyle}>⟵ Anterior</button>
        <button onClick={nextSlide} style={buttonStyle}>Siguiente ⟶</button>
      </div>
    </div>
  );
}

const buttonStyle = {
  backgroundColor: "#00E6A8",
  color: "#0A0A23",
  border: "none",
  padding: "0.75rem 1.5rem",
  margin: "0 1rem",
  borderRadius: "8px",
  fontSize: "1rem",
  cursor: "pointer"
};
