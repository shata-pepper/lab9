const express = require('express');
const mongoose = require('mongoose');
const app = express();
const uri = 'mongodb+srv://ahmed12shata_db_user:qtvpvOT5ZnZ9CbNX@cluster0.w1f78pk.mongodb.net';//this isnt the real uri for safety reasons

async function databaseConnect() {
    try {
        await mongoose.connect(uri);
        console.log('successful connection');
    } catch (error) {
        console.log(error);
    }
}

function logger(req, res, next) {
    console.log('dbfidkdf');
    next();
}

app.use(logger);

const booksSchema = new mongoose.Schema({
    name: String,
    pages: String
});

const Book = mongoose.model('Book', booksSchema);

// app.get('/', (req, res) => {
//     res.send('jg');
// });

// app.get('/health', (req, res) => {
//     res.send('404');
// });

app.post('/books', async (req, res) => {
    const newBook = await Book.create({ name: 'uhrw', pages: '100' });
    res.send(newBook);
});

app.post('/books/save', async (req, res) => {
    const newBook = new Book({ name: 'Sawuhiok', pages: '120' });
    await newBook.save();
    res.send(newBook);
});

app.listen(5000, () => {
    console.log('listening on port 5000');
    databaseConnect();
});