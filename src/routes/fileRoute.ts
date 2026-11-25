import express, {Request, Response, NextFunction } from "express";
import FileController from "../controllers/fileController";
import upload from "../utils/multer";

const router = express.Router();

const STATIC_AUTH_TOKEN = process.env.AUTH_KEY;

function requireStaticAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.header("Authorization");

  if (!STATIC_AUTH_TOKEN || authHeader !== STATIC_AUTH_TOKEN) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  return next();
}

router.use(requireStaticAuth);

router.get("/", FileController.allFiles);
router.get("/:id", FileController.downloadFile);
router.post("/upload", upload.single("file"), FileController.upload);
router.delete("/", FileController.deleteManyFiles);
router.delete("/:id", FileController.deleteFile);

export default router;
