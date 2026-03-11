const express = require("express");
const path = require("path");
const morgan = require("morgan");
const chalk = require("chalk");
const cookieParser = require("cookie-parser");
const session = require("express-session");
const mongoose = require("mongoose");

const app = express();

/* ==============================
   MODELO
============================== */

const Entrevista = require("./models/Entrevista");

/* ==============================
   CONFIGURACION
============================== */

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan("dev"));

const PORT = process.env.PORT || 4000;

/* ==============================
   CONEXION MONGODB
============================== */

const MONGO_URI =
  process.env.MONGO_URI ||
  "mongodb+srv://felixrios2006cr_db_user:Uned20061195@clusterpruebas.7alrlim.mongodb.net/entrevistas?retryWrites=true&w=majority";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("MongoDB Atlas conectado"))
  .catch((err) => console.error("Error conectando MongoDB:", err));

/* ==============================
   SESSION
============================== */

const SESSION_SECRET = process.env.SESSION_SECRET || "dev-secret-123";

app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  }),
);

/* ==============================
   HOME
============================== */

app.get("/", (req, res) => {
  res.render("home");
});

/* ==============================
   FORMULARIO ENTREVISTA GENERAL
============================== */

app.get("/entrevista", (req, res) => {
  res.render("entrevista", { error: null });
});

/* ==============================
   GUARDAR ENTREVISTA GENERAL
============================== */

app.post("/entrevista", async (req, res) => {
  const {
    nombre,
    edad,
    genero,
    ocupacion,
    lugar,
    pregunta1,
    pregunta2,
    pregunta3,
    pregunta4,
    pregunta5,
    pregunta6,
    pregunta7,
    pregunta8,
  } = req.body;

  if (
    !nombre ||
    !edad ||
    !genero ||
    !ocupacion ||
    !lugar ||
    !pregunta1 ||
    !pregunta2 ||
    !pregunta3 ||
    !pregunta4 ||
    !pregunta5 ||
    !pregunta6 ||
    !pregunta7 ||
    !pregunta8
  ) {
    return res.render("entrevista", {
      error: "Todos los campos son obligatorios",
    });
  }

  try {
    const nuevaEntrevista = new Entrevista({
      tipo: "general",
      nombre,
      edad,
      genero,
      ocupacion,
      lugar,
      pregunta1,
      pregunta2,
      pregunta3,
      pregunta4,
      pregunta5,
      pregunta6,
      pregunta7,
      pregunta8,
    });

    await nuevaEntrevista.save();

    res.render("gracias");
  } catch (err) {
    console.error("Error guardando entrevista general:", err);

    res.render("entrevista", {
      error: "Error guardando la entrevista",
    });
  }
});

/* ==============================
   FORMULARIO ENTREVISTA ESPECIFICA
============================== */

app.get("/entrevista_especifica", (req, res) => {
  res.render("entrevista_especifica", { error: null });
});

/* ==============================
   GUARDAR ENTREVISTA ESPECIFICA
============================== */

app.post("/entrevista_especifica", async (req, res) => {
  const {
    nombre,
    ocupacion,
    institucion,
    tiempo,
    pregunta1,
    pregunta2,
    pregunta3,
    pregunta4,
    pregunta5,
    pregunta6,
    pregunta7,
    pregunta8,
  } = req.body;

  if (
    !nombre ||
    !ocupacion ||
    !institucion ||
    !tiempo ||
    !pregunta1 ||
    !pregunta2 ||
    !pregunta3 ||
    !pregunta4 ||
    !pregunta5 ||
    !pregunta6 ||
    !pregunta7 ||
    !pregunta8
  ) {
    return res.render("entrevista_especifica", {
      error: "Todos los campos son obligatorios",
    });
  }

  try {
    const nuevaEntrevista = new Entrevista({
      tipo: "especifica",
      nombre,
      ocupacion,
      institucion,
      tiempo,
      pregunta1,
      pregunta2,
      pregunta3,
      pregunta4,
      pregunta5,
      pregunta6,
      pregunta7,
      pregunta8,
    });

    await nuevaEntrevista.save();

    res.redirect("/entrevistas");
  } catch (error) {
    console.error("Error guardando entrevista específica:", error);

    res.render("entrevista_especifica", {
      error: "Error guardando entrevista específica",
    });
  }
});

/* ==============================
   LISTAR ENTREVISTAS
============================== */

app.get("/entrevistas", async (req, res) => {
  try {
    const entrevistas = await Entrevista.find().sort({ createdAt: -1 });

    res.render("entrevistas", { entrevistas });
  } catch (error) {
    console.error("Error cargando entrevistas:", error);
    res.status(500).send("Error cargando entrevistas");
  }
});

/* ==============================
   VER ENTREVISTA
============================== */

app.get("/entrevista/:id", async (req, res) => {
  try {
    const entrevista = await Entrevista.findById(req.params.id);

    if (!entrevista) {
      return res.status(404).send("Entrevista no encontrada");
    }

    res.render("detalle_entrevista", { entrevista });
  } catch (error) {
    console.error("Error cargando entrevista:", error);
    res.status(500).send("Error cargando entrevista");
  }
});

/* ==============================
   ELIMINAR ENTREVISTA
============================== */

app.post("/entrevista/:id/eliminar", async (req, res) => {
  try {
    await Entrevista.findByIdAndDelete(req.params.id);
    res.redirect("/entrevistas");
  } catch (error) {
    console.error("Error eliminando entrevista:", error);
    res.status(500).send("Error eliminando entrevista");
  }
});

/* ==============================
   MENU ANALISIS
============================== */

app.get("/analisis", (req, res) => {
  res.render("analisis_menu");
});

/* ==============================
   RESPUESTAS POR PREGUNTA
============================== */

app.get("/analisis/:pregunta", async (req, res) => {
  const numero = req.params.pregunta;

  if (!["1", "2", "3", "4", "5", "6", "7", "8"].includes(numero)) {
    return res.status(400).send("Número de pregunta inválido");
  }

  try {
    const entrevistas = await Entrevista.find().sort({ createdAt: -1 });

    res.render("analisis_pregunta", {
      entrevistas,
      numero,
    });
  } catch (error) {
    console.error("Error cargando análisis:", error);
    res.status(500).send("Error cargando análisis");
  }
});

/* ==============================
   SERVIDOR
============================== */

app.listen(PORT, () => {
  console.log(" EXPRESS SERVER STARTED ");
  console.log("Running at: http://localhost:4000");
  console.log("Press Ctrl+C to stop the server.");
});
