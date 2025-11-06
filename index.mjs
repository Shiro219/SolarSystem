import fetch from 'node-fetch';
import express from 'express';
const solarSystem = (await import('npm-solarsystem')).default;

const app = express();
app.set("views engine", "ejs");
app.use(express.static("public"));

//root route
app.get('/', async (req, res) => {
   let url = "https://pixabay.com/api/?key=20426927-497d14db9c234faf7d0df8317&per_page=50&orientation=horizontal&q=solar%20system";
   let response = await fetch(url);
   let data = await response.json();
   console.log(data);
   let randomImage = data.hits[Math.floor(Math.random() * data.hits.length)].webformatURL;
   res.render('home.ejs', {randomImage})
});

app.get('/planet', (req, res) => {
   let planet_name = req.query.planetName;
   let planetInfo = solarSystem[`get${planet_name}`]();
   res.render('planetInfo.ejs', {planetInfo, planet_name});
});



app.get('/NASAPOD', (req, res) => {
   res.render('NASA.ejs')
});

app.listen(3000, () => {
   console.log('server started');
});