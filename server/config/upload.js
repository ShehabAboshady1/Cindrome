import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Configure local disk storage for uploads
const storage = multer.diskStorage({
  destination(req, file, cb) {
    if (file.fieldname === "avatar") {
      cb(null, path.join(__dirname, "../../client/assets/avatars"));
    } else if (file.fieldname === "backdrop") {
      cb(null, path.join(__dirname, "../../client/assets/backdrops"));
    }
  },
  // Generate unique filename to avoid collisions
  filename(req, file, cb) {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  },
});

export const upload = multer({ storage });
