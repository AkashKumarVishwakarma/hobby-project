const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

// const ejs = require('ejs');

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  fs.readdir(`./files`, (err, files) => {
    if (err) {
      return console.log('Unable to scan directory: ' + err);
    }
    res.render("index", { filesList: files });
  });
});

app.get('/files/:filename', (req, res) => {
  fs.readFile(`./files/${req.params.filename}`, 'utf8', (err, data) => {
    if (err) {
      return console.log('Unable to read file: ' + err);
    }
    res.render("show", { fileContent: data, fileName: req.params.filename });
  });
});

app.get('/edit/:filename', (req, res) => {
  res.render('edit', { fileName: req.params.filename });
});

app.post('/edit', (req, res) => {
  const previousName = req.body.previous;
  const newName = req.body.new;

  fs.rename(`./files/${previousName}`, `./files/${newName}`, (err) => {
    if (err) {
      return console.log('Unable to rename file: ' + err);
    }
    res.redirect('/');
  });
});

app.post('/create', (req, res) => {
  // console.log(req.body);
  fs.writeFile(`./files/${req.body.title.split(' ').join('_')}.txt`, req.body.details, (err) => {
    if (err) {
      return console.log(err);
    }
    res.redirect('/');

  });
});




// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });

app.listen(3000);
