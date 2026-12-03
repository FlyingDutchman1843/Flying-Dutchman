import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import { getWatchlist, addMovie, updateMovie, deleteMovie } from "../utils/db.js";
import { authorizeModification } from "../middleware/authorize.js";

const router = Router();

router.use(authenticate);

router.get("/:userId", (req, res) => {
    res.status(200).send(getWatchlist(req.params.userId));
});

router.post("/:userId/movies", authorizeModification, (req, res) => {
    const movie = addMovie(req.params.userId, req.body);
    res.status(201).json({"message": `Movie ${movie.title} added successfully!`})
});

router.put("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const movie = updateMovie(req.params.userId, req.params.movieId, req.body);
    res.status(200).json({"message": `${movie.title} has been updated!`});
});

router.delete("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const movie = deleteMovie(req.params.userId, req.params.movieId);
    res.status(200).json({"message": `The movie has been successfully deleted.`})
});

export default router;