const express = require('express');
const expressLayouts = require('express-ejs-layouts');

const session = require('express-session');
const cookieParser = require('cookie-parser');
const flash = require('connect-flash');

require('./utils/db');
const Contact = require('./model/contact');

const app = express();
const port = 3000;

// set up ejs
app.set('view engine', 'ejs');
app.use(expressLayouts); 
app.use(express.static('public')); 
app.use(express.urlencoded({ extended: true}));

// konfigurasi flash
app.use(cookieParser('secret'));
app.use(
  session({
    cookie: { maxAge: 6000},
    secret: 'secret',
    resave: true,
    saveUninitialized: true,
  })
);
app.use(flash());


// ini halaman home
app.get('/', (req, res) => {
    const mahasiswa = [
      {
        nama: 'panji malik',
        email: 'panji@gmail.com'
      },
      {
        nama: 'doody kurniawan',
        email: 'dody@gmail.com'
      },
      {
        nama: 'izzuk murzaki',
        email: 'izul@gmail.com'
      },
    ]
    res.render('index', {
      nama: 'panjimalik',
      title: 'halaman home',
      mahasiswa,
      layout: 'layouts/main-layout',
    });
    console.log('ini halaman home');
});

// halaman about
app.get('/about', (req, res) => {
  res.render('about', {
    title: 'halaman about',
    layout: 'layouts/main-layout',
  });
});

// halaman contact
app.get('/contact', async (req, res) => {

  const contacts = await Contact.find();
  
  res.render('contact',  {
    title: 'halaman contact',
    layout: 'layouts/main-layout',
    contacts,
    msg: req.flash('msg'),
  });
});

// halaman detail contact
app.get('/contact/:nama', async (req, res) => {
  const contact = await Contact.findOne({ nama: req.params.nama});

  res.render('detail',  {
    title: 'halaman detail contact',
    layout: 'layouts/main-layout',
    contact,
  });
});

app.listen(port, () => {
    console.log(`Mongo Contact App | listening at http:localhost:${port}`);
});