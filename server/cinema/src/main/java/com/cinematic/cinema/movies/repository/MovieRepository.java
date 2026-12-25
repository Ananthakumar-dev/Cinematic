package com.cinematic.cinema.movies.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cinematic.cinema.movies.model.Movie;

public interface MovieRepository extends JpaRepository<Movie, Long> {
    boolean existsByTitleIgnoreCase(String title);
    boolean existsByTitleIgnoreCaseAndIdNot(String title, Long id);
    boolean existsBySlug(String slug);
    boolean existsBySlugAndIdNot(String slug, Long id);
}
