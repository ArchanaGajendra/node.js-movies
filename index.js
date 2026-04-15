const express = require('express')

const app = express();
const port = 3000;

// pare json using express
app.use(express.json());
app.use(express.urlencoded({ extended: false}));

let movies = [
    {
        id: "1",
        title: "Mask",
        director: "john",
        release_date: "2010-10-22",
    },
    {
        id: "2",
        title: "conjuring",
        director: "jack",
        release_date: "2022-02-24",
    },
    {
        id: "3",
        title: "scream",
        director: "nick",
        release_date: "2025-09-01",
    },
];

//get the movie list in the form of json or ima show
app.get('/movie',(req,res) =>{
    res.json(movies)
});

//add a movie
app.post("/movie", (req,res) =>{
    const movie = req.body;

    console.log(movie);
    movies.push(movie);
    res.send("movies is added to the list");

});

//search for a movoe
app.get('/movie/:id', (req,res) => {
    const id = req.params.id

    for (let movie of movies) {
        if(movie.id === id) {
            res.json(movie)
            return
        }
    }
    res.status(404).send('movie not found')
});

// remove a movie

app.delete('/movie', (req,res) => {
    const id = req.params.id

    movies = movies.filter(movie => {
        if(movie.id != id) {
            return true;
        } 
        return false;
    });
    res.send(" movie is deleted");
});

//get the server to listen at port

app.listen(port, () => console.log(`server listening at port ${port}`));
