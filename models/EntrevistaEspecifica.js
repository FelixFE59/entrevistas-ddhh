const mongoose = require("mongoose");

const entrevistaEspecificaSchema = new mongoose.Schema(
  {
    nombre: String,
    ocupacion: String,
    institucion: String,
    tiempo: String,

    pregunta1: String,
    pregunta2: String,
    pregunta3: String,
    pregunta4: String,
    pregunta5: String,
    pregunta6: String,
    pregunta7: String,
    pregunta8: String,
  },
  { timestamps: true },
);

module.exports = mongoose.model(
  "EntrevistaEspecifica",
  entrevistaEspecificaSchema,
);
