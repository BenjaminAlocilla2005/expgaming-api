const mongoose = require("mongoose");

const resenaSchema = new mongoose.Schema(
  {
    juegoId: { type: mongoose.Schema.Types.ObjectId, ref: "Juego", required: true },
    autor: { type: String, required: true, trim: true, minlength: 2 },
    puntaje: { type: Number, required: true, min: 1, max: 5 },
    comentario: { type: String, required: true, trim: true, minlength: 5 },
    fotoUrl: { type: String, trim: true, default: "" },
    creadaEn: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Índice compuesto para filtrar por juego y ordenar por fecha descendente
resenaSchema.index({ juegoId: 1, creadaEn: -1 });

module.exports = mongoose.model("Resena", resenaSchema);