import express from "express";
import cors from "cors";
import session from "express-session";
import path from "path";
import { fileURLToPath } from "url";
import multer from "multer";

// Routes
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import petRoutes from "./routes/petRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";

// Configurações para __dirname no ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Sessão
app.use(
  session({
    secret: "adotpet_secret_key",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 }, // 1 hora
  })
);

// Pasta para arquivos públicos (CSS, JS, imagens fixas)
app.use(express.static(path.join(__dirname, "../frontend/public")));

// ✅ Servir arquivos da pasta uploads (backend/uploads)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Configuração multer para upload de imagens (salva em backend/uploads)
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "uploads")); // pasta backend/uploads
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + "-" + uniqueSuffix + ext);
  },
});
export const upload = multer({ storage });

// Rotas
app.use("/users", userRoutes);
app.use("/auth", authRoutes);
app.use("/pets", petRoutes);
app.use("/chat", chatRoutes);

// Rota teste
app.get("/", (req, res) => {
  res.send("Backend AdotPet rodando!");
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});


