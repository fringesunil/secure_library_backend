const Book = require("../models/bookModel");
const { imageUpload } = require("../utlis/imageUpload");


const getAllbooks = async (req, res) => {
    const book = await Book.find().exec();
    res.json(book)
}

const getbookbyid = async (req, res) => {
    const book = await Book.findById(req.params.bookid).exec();
    res.json(book)

}

const addbook = async (req, res) => {
    try {
        console.log("BODY:", req.body);
        console.log("FILES:", req.files);
        const { title, ...data } = req.body;

        const existingBook = await Book.findOne({ title });
        if (existingBook) {
            return res.status(400).json({ message: 'Book already exists' });
        }
        let coverImageUrl = "";
        let pdfUrl = "";
        if (req.files.coverimage) {
            coverImageUrl = await imageUpload(
                req.files.coverimage[0].path,
            );
        }
        if (req.files.pdfUrl) {
            pdfUrl = await imageUpload(
                req.files.pdfUrl[0].path,
            );
        }

        const book = new Book({
            ...data,
            title,
            coverimage: coverImageUrl,
            pdfUrl: pdfUrl
        });
        await book.save();
        res.json(book);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error });
    }
};

const updateBook = async (req, res) => {
    const updatebook = await Book.findByIdAndUpdate(req.params.bookid, req.body, { new: true })
    res.json(updatebook)
}

const deleteBook = async (req, res) => {
    await Book.findByIdAndDelete(req.params.bookid)
    res.send('Delete Successfully')
}

module.exports = {
    getAllbooks,
    getbookbyid, 
    addbook, 
    updateBook, 
    deleteBook
}