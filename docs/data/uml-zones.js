window.APP_DATA = window.APP_DATA || {};

/* Exact sub-pixel normalized bounding boxes [0..1] measured from UML_LabControl_UNI_Mejorado.svg (4621x3700) */
window.APP_DATA.umlZones = {
  all: {
    label: "Vista Completa",
    box: { x: 0.0, y: 0.0, w: 1.0, h: 1.0 },
    highlight: false
  },
  lab: {
    label: "Laboratorio",
    box: { x: 0.000, y: 0.002, w: 0.411, h: 0.690 },
    highlight: true
  },
  equipo: {
    label: "Equipo",
    box: { x: 0.586, y: 0.002, w: 0.409, h: 0.335 },
    highlight: true
  },
  prestamo: {
    label: "Prestamo",
    box: { x: 0.586, y: 0.354, w: 0.409, h: 0.337 },
    highlight: true
  },
  estudiante: {
    label: "Estudiante",
    box: { x: 0.586, y: 0.704, w: 0.409, h: 0.236 },
    highlight: true
  },
  relaciones: {
    label: "Relaciones y Nota",
    box: { x: 0.405, y: 0.140, w: 0.192, h: 0.725 },
    highlight: true
  }
};
