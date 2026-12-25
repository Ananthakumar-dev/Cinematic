package com.cinematic.cinema.movies.controller;

import org.springframework.web.bind.annotation.RestController;

import com.cinematic.cinema.movies.dto.MovieRequest;
import com.cinematic.cinema.movies.model.Movie;
import com.cinematic.cinema.movies.service.MovieService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;


@RestController
@RequestMapping("/api/cinema/movies")
@RequiredArgsConstructor
public class MovieController {
    private final MovieService movieService;

    @GetMapping("/")
    public List<Movie> getAllMovies() {
        return movieService.getAllMovies();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Movie> getMovieById(@PathVariable Long id) {
        Movie movie = movieService.getMovieById(id);
        return ResponseEntity.status(HttpStatus.FOUND).body(movie);
    }

    @PostMapping(value = "/add", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Movie> addMovie(@Valid @ModelAttribute MovieRequest request) {
        Movie newMovie = movieService.addMovie(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(newMovie);
    }

    @PutMapping(value = "/update/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Movie> updateMovie(@Valid @ModelAttribute MovieRequest request, @PathVariable Long id) {
        Movie updatedMovie = movieService.updateMovie(id, request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(updatedMovie);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteMovie(@PathVariable Long id) {
        movieService.deleteMovie(id);
        return ResponseEntity.status(HttpStatus.OK).body("Movie deleted successfully");
    }
}
