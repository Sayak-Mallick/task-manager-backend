import multer from "multer";
import path from "node:path";

export const upload = multer({
  dest: path.resolve(__dirname, "../../public/uploads/tasks"),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedFileTypes = [".jpg", ".jpeg", ".png", ".pdf"];
    const fileExtension = path.extname(file.originalname);
    if (allowedFileTypes.includes(fileExtension)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type"));
    }
  },
});
