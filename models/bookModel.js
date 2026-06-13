const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
   title:String,
   author:String,
   genre:String,
   rating:Number,
   year:String,
   pages:Number,
   language:String,
   publisher:String,
   description:String,
   coverimage:String,
   pdfUrl:String

  });

  const Book = mongoose.model('Book', bookSchema);

  module.exports =Book