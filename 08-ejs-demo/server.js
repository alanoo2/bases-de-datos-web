const express = require('express');
const app = express();

// set the view engine to ejs
app.set('view engine', 'ejs');

// use res.render to load up an ejs view file

// index page
app.get('/', (req, res) => {
  const mascots = [
    { name: '<em>Sammy</em>', organization: "DigitalOcean", birth_year: 2012},
    { name: '<em>Tux</em>', organization: "Linux", birth_year: 1996},
    { name: '<em>Moby Dock</em>', organization: "Docker", birth_year: 2013},
    { name: '<em>Duke</em>', organization: "Java", birth_year: 2006}
  ];

  const tagline = "No programming concept is complete without a cute animal mascot.";

  res.render('pages/index', {
    mascots: mascots,
    tagline: tagline
  });
});

// about page
app.get('/about', (req, res) => {
  res.render('pages/about');
});

app.listen(8080, () => console.log('Server is listening on port 8080'));