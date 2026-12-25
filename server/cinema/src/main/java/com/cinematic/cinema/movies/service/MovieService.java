package com.cinematic.cinema.movies.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.cinematic.cinema.common.service.FileStorageService;
import com.cinematic.cinema.common.service.UtilService;
import com.cinematic.cinema.exception.ResourceAlreadyExistsException;
import com.cinematic.cinema.exception.ResourceNotFoundException;
import com.cinematic.cinema.movies.dto.MovieRequest;
import com.cinematic.cinema.movies.model.Movie;
import com.cinematic.cinema.movies.repository.MovieRepository;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Service
public class MovieService {
    private final FileStorageService fileStorageService;
    private final MovieRepository movieRepository;
    private final UtilService utilService;

    private final String POSTER_DIR = "movies/posters";
    private final String BACKDROP_DIR = "movies/backdrops";


    public List<Movie> getAllMovies() {
        return movieRepository.findAll();
    }

    public Movie getMovieById(Long id) {
        return movieRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Movie not found with id: " + id));
    }

    public Movie addMovie(MovieRequest request) {
        if (movieRepository.existsByTitleIgnoreCase(request.getTitle())) {
            throw new ResourceAlreadyExistsException("Movie with title already exists");
        }

        String slug = utilService.generateSlug(request.getTitle());
        if (movieRepository.existsBySlug(slug)) {
            throw new ResourceAlreadyExistsException("Movie with slug already exists");
        }

        Movie movie = new Movie();
        movie.setSlug(slug);
        mapRequestToMovie(request, movie);
        handleMediaUploads(request, movie);

        return movieRepository.save(movie);
    }

    public Movie updateMovie(Long id, MovieRequest request) {
        Movie movie = getMovieById(id);

        if (movieRepository.existsByTitleIgnoreCaseAndIdNot(request.getTitle(), id)) {
            throw new ResourceAlreadyExistsException("Movie with title already exists");
        }

        String slug = utilService.generateSlug(request.getTitle());
        if (movieRepository.existsBySlugAndIdNot(slug, id)) {
            throw new ResourceAlreadyExistsException("Movie with slug already exists");
        }

        movie.setSlug(slug);
        mapRequestToMovie(request, movie);
        handleMediaUploads(request, movie);

        return movieRepository.save(movie);
    }

    public void deleteMovie(Long id) {
        Movie movie = getMovieById(id);

        fileStorageService.deleteFile(movie.getPosterUrl(), POSTER_DIR);
        deleteExistingBackdrops(movie.getBackDropUrl());

        movieRepository.delete(movie);
    }

    private void mapRequestToMovie(MovieRequest request, Movie movie) {
        movie.setTitle(request.getTitle().trim());
        movie.setTagline(request.getTagline());
        movie.setOverview(request.getOverview());
        movie.setReleaseDate(request.getReleaseDate());
        movie.setRuntime(request.getRuntime());
        movie.setStatus(request.getStatus());
        movie.setGenres(request.getGenres() != null ? new ArrayList<>(request.getGenres()) : new ArrayList<>());
        movie.setCertification(request.getCertification());
        movie.setOriginalLanguage(request.getOriginalLanguage());
        movie.setDubbedLanguages(
                request.getDubbedLanguages() != null
                        ? new ArrayList<>(request.getDubbedLanguages())
                        : new ArrayList<>());
        movie.setPromoted(Boolean.TRUE.equals(request.getPromoted()));
        movie.setTrailerUrl(request.getTrailerUrl());
        if (request.getInterestCount() != null) {
            movie.setInterestCount(request.getInterestCount());
        } else if (movie.getInterestCount() == null) {
            movie.setInterestCount(0);
        }
    }

    private void handleMediaUploads(MovieRequest request, Movie movie) {
        MultipartFile poster = request.getPoster();
        if (poster != null && !poster.isEmpty()) {
            String oldPoster = movie.getPosterUrl();
            String newPoster = fileStorageService.storeFile(poster, POSTER_DIR);
            movie.setPosterUrl(newPoster);
            fileStorageService.deleteFile(oldPoster, POSTER_DIR);
        }

        List<MultipartFile> validBackdrops = request.getBackDrop() == null
                ? List.of()
                : request.getBackDrop().stream()
                        .filter(file -> file != null && !file.isEmpty())
                        .toList();

        if (!validBackdrops.isEmpty()) {
            List<String> oldBackdrops = movie.getBackDropUrl();
            List<String> newBackdrops = fileStorageService.storeFiles(validBackdrops, BACKDROP_DIR);
            movie.setBackDropUrl(newBackdrops);
            deleteExistingBackdrops(oldBackdrops);
        }
    }

    private void deleteExistingBackdrops(List<String> backdrops) {
        if (backdrops == null || backdrops.isEmpty()) {
            return;
        }
        for (String backdrop : backdrops) {
            fileStorageService.deleteFile(backdrop, BACKDROP_DIR);
        }
    }
}
