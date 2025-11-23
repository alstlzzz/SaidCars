import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cars from "./data/cars.js";   // Importa la lista de autos

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")));

// Motor EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
  const search = req.query.q || '';

  const filteredCars = cars.filter(car =>
    car.title.toLowerCase().includes(search.toLowerCase())
  );

  res.render("index", {
    data: filteredCars,
    search,
  });
});

app.get("/auto/:id", (req, res) => {
  const item = cars.find(a => a.id === req.params.id);
  if (!item) return res.status(404).send("Auto no encontrado");

  res.render("index", { 
    data: cars, 
    selected: item,
    search: ""   // <-- Para que index.ejs nunca truene
  });
});

app.listen(3000, () =>
  console.log("🔥 Servidor adelante:  http://localhost:3000")
);
