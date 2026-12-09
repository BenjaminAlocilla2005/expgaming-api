const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const Juego = require("../models/juegos");
const Resena = require("../models/Resena");
const ColeccionUsuario = require("../models/ColeccionUsuario");

function esIdValido(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// GET /api/juegos -> lista juegos
router.get("/juegos", async (req, res) => {
  try {
    const juegos = await Juego.find().sort({ createdAt: -1 });
    res.json(juegos);
  } catch (err) {
    res.status(500).json({ message: "Error al obtener juegos" });
  }
});

// POST /api/juegos -> crea un juego
router.post("/juegos", async (req, res) => {
  try {
    const juego = await Juego.create(req.body);
    res.status(201).json(juego);
  } catch (err) {
    res.status(400).json({ message: err.message || "Error al crear juego" });
  }
});

// PATCH /api/juegos/:id -> actualiza un juego
router.patch("/juegos/:id", async (req, res) => {
  try {
    if (!esIdValido(req.params.id)) {
      return res.status(400).json({ message: "ID de juego no válido" });
    }
    const actualizado = await Juego.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!actualizado) {
      return res.status(404).json({ message: "Juego no encontrado" });
    }
    res.json(actualizado);
  } catch (err) {
    res.status(400).json({ message: err.message || "Error al actualizar" });
  }
});

// GET /api/juegos/:id/resenas -> lista reseñas de un juego
router.get("/juegos/:id/resenas", async (req, res) => {
  try {
    if (!esIdValido(req.params.id)) {
      return res.status(400).json({ message: "ID de juego no válido" });
    }
    const resenas = await Resena.find({ juegoId: req.params.id }).sort({ createdAt: -1 });
    res.json(resenas);
  } catch (err) {
    res.status(500).json({ message: "Error al obtener reseñas" });
  }
});

// POST /api/juegos/:id/resenas -> crea reseña para un juego
router.post("/juegos/:id/resenas", async (req, res) => {
  try {
    if (!esIdValido(req.params.id)) {
      return res.status(400).json({ message: "ID de juego no válido" });
    }
    const juegoExiste = await Juego.exists({ _id: req.params.id });
    if (!juegoExiste) {
      return res.status(404).json({ message: "El juego indicado no existe" });
    }

    const resena = await Resena.create({
      juegoId: req.params.id,
      autor: req.body.autor,
      puntaje: req.body.puntaje,
      comentario: req.body.comentario,
      fotoUrl: req.body.fotoUrl || "",
    });
    res.status(201).json(resena);
  } catch (err) {
    res.status(400).json({ message: err.message || "Error al crear reseña" });
  }
});

// DELETE /api/resenas/:id -> elimina una reseña
router.delete("/resenas/:id", async (req, res) => {
  try {
    if (!esIdValido(req.params.id)) {
      return res.status(400).json({ message: "ID de reseña no válido" });
    }
    const eliminada = await Resena.findByIdAndDelete(req.params.id);
    if (!eliminada) {
      return res.status(404).json({ message: "Reseña no encontrada" });
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ message: "Error al eliminar reseña" });
  }
});

// GET /api/biblioteca -> lista colección de usuario
router.get("/biblioteca", async (req, res) => {
  try {
    const items = await ColeccionUsuario.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Error al obtener biblioteca" });
  }
});

// POST /api/biblioteca -> agrega juego a la biblioteca
router.post("/biblioteca", async (req, res) => {
  try {
    if (!req.body.juegoId || !esIdValido(req.body.juegoId)) {
      return res.status(400).json({ message: "juegoId no válido" });
    }
    const juegoExiste = await Juego.exists({ _id: req.body.juegoId });
    if (!juegoExiste) {
      return res.status(404).json({ message: "El juego indicado no existe" });
    }

    const item = await ColeccionUsuario.create({
      usuario: req.body.usuario,
      juegoId: req.body.juegoId,
      estado: req.body.estado || "pendiente",
      horasJugadas: req.body.horasJugadas || 0,
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message || "Error al guardar en biblioteca" });
  }
});

module.exports = router;