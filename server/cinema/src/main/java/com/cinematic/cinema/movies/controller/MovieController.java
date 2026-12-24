package com.cinematic.cinema.movies.controller;

import org.springframework.web.bind.annotation.RestController;

import com.cinematic.cinema.movies.model.Movie;
import com.cinematic.cinema.movies.service.MovieService;

import lombok.RequiredArgsConstructor;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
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
}
