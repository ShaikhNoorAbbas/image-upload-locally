import express from "express";
import multer from "multer";
import path from "path";
import { v4 as uuid } from "uuid";
let app = express();
// setting ViewEngine
app.set('view engine', 'ejs')
//for style files
app.use(express.static(path.join(path.resolve(), 'public')))

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Destination where file will upload in local system
        cb(null, path.join(path.resolve(), 'upload'))
    },
    filename: function (req, file, cb) {
        //unique FileName
        const random = uuid();
        cb(null, random + file.originalname);
    }
})
const upload = multer({ storage: storage })
app.get('/', (req, res) => {
    res.render('index');
})

app.post("/profile", upload.single('file'), function (req, res) {
    console.log(req.file, req.body)

    res.redirect('/')
})



let port = 1000;
app.listen(port, () => console.log(`Port is running on: ${port}`))