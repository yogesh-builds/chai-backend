import multer from "multer"


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp")
  },
  filename: function (req, file, cb) {
      cb(null, file.originalname) //file.originalname keeps the file name as given by uploader, there are many more options for how the filename should be kept.
    }
})

export const upload = multer({ storage: storage })
