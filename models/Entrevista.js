const mongoose = require("mongoose");

const entrevistaSchema = new mongoose.Schema(
  {
    tipo: {
      type: String,
      required: true,
      enum: ["general", "especifica"],
      default: "general",
    },

    nombre: {
      type: String,
      required: true,
      trim: true,
    },

    edad: {
      type: Number,
      required: function () {
        return this.tipo === "general";
      },
    },

    genero: {
      type: String,
      required: function () {
        return this.tipo === "general";
      },
      trim: true,
    },

    ocupacion: {
      type: String,
      required: true,
      trim: true,
    },

    lugar: {
      type: String,
      required: function () {
        return this.tipo === "general";
      },
      trim: true,
    },

    institucion: {
      type: String,
      required: function () {
        return this.tipo === "especifica";
      },
      trim: true,
    },

    tiempo: {
      type: String,
      required: function () {
        return this.tipo === "especifica";
      },
      trim: true,
    },

    pregunta1: { type: String, required: true },
    pregunta2: { type: String, required: true },
    pregunta3: { type: String, required: true },
    pregunta4: { type: String, required: true },
    pregunta5: { type: String, required: true },
    pregunta6: { type: String, required: true },
    pregunta7: { type: String, required: true },
    pregunta8: { type: String, required: true },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Entrevista", entrevistaSchema);
