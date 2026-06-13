const express = require('express')
const { getAllbooks, getbookbyid, addbook, updateBook, deleteBook } = require('../controller/bookController')
const { upload } = require('../middleware/multer')
const router = express.Router()


router.get('/', getAllbooks)

router.get('/:bookid', getbookbyid)

router.post('/',  upload.fields([
        { name: "coverimage", maxCount: 1 },
        { name: "pdfUrl", maxCount: 1 }
    ]), addbook)

router.patch('/:bookid',updateBook)

router.delete('/:bookid', deleteBook)

module.exports = router