window.APP_DATA = window.APP_DATA || {};

/* Exact sub-pixel normalized bounding boxes [0..1] measured from UML_LabControl_UNI_Mejorado.png (4841x3770) */
window.APP_DATA.umlZones = {
  all: {
    label: "Vista Completa",
    box: { x: 0.0, y: 0.0, w: 1.0, h: 1.0 },
    highlight: false
  },
  lab: {
    label: "Laboratorio",
    box: { x: 0.025, y: 0.011, w: 0.392, h: 0.677 },
    highlight: true
  },
  equipo: {
    label: "Equipo",
    box: { x: 0.584, y: 0.011, w: 0.390, h: 0.329 },
    highlight: true
  },
  prestamo: {
    label: "Prestamo",
    box: { x: 0.584, y: 0.357, w: 0.390, h: 0.331 },
    highlight: true
  },
  estudiante: {
    label: "Estudiante",
    box: { x: 0.584, y: 0.701, w: 0.390, h: 0.232 },
    highlight: true
  },
  relaciones: {
    label: "Relaciones y Nota",
    box: { x: 0.345, y: 0.088, w: 0.315, h: 0.775 },
    highlight: true
  }
};
