const mongoose = require("mongoose");

const coleccionUsuarioSchema = new mongoose.Schema(
  {
    usuario: { type: String, required: true, trim: true, minlength: 2 },
    juegoId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Juego",
      required: true,
    },
    estado: {
      type: String,
      enum: ["pendiente", "jugando", "completado"],
      default: "pendiente",
    },
    horasJugadas: { type: Number, min: 0, default: 0 },
  },
  { timestamps: true }
);

coleccionUsuarioSchema.index({ usuario: 1, juegoId: 1 });

module.exports = mongoose.model("ColeccionUsuario", coleccionUsuarioSchema);