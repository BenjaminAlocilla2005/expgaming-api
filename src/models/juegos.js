const mongoose = require("mongoose");

const juegosSchema = new mongoose.Schema(
  {
    titulo: { type: String, required: true, trim: true },
    plataforma: { type: String, required: true, trim: true },
    genero: { type: String, required: true, trim: true },
    lanzamiento: { type: Date, default: null },
    imagenUrl: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

// Índice para búsquedas y ordenamiento por título
juegosSchema.index({ titulo: 1 });

module.exports = mongoose.model("Juego", juegosSchema);