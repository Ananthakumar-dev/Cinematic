package com.cinematic.cinema.movies.model;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.cinematic.cinema.movies.enums.Genre;
import com.cinematic.cinema.movies.enums.Language;
import com.cinematic.cinema.movies.enums.MovieCertification;
import com.cinematic.cinema.movies.enums.MovieStatus;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Entity
@Table(
    name = "movies"
)
public class Movie {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false, length = 25)
    private String slug;

    @Column(unique = true, nullable = false, length = 255)
    private String title;

    @Column(length = 255)
    private String tagline;

    @Column(length = 1000)
    private String overview;

    private LocalDate releaseDate;

    @Column(comment = "Duration of the movie")
    private Integer runtime;

    @Enumerated(EnumType.STRING)
    private MovieStatus status;

    private List<Genre> genres;

    @Enumerated(EnumType.STRING)
    private MovieCertification certification;

    @Enumerated(EnumType.STRING)
    private Language originalLanguage;

    private List<Language> DubbedLanguages;

    private Boolean promoted;

    private String posterUrl;

    private String trailerUrl;

    private List<String> backDropUrl;

    private Integer interestCount;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    public void setCreatedAt() {
        this.createdAt = LocalDateTime.now();
    }

    @PreUpdate
    public void setUpdatedAt() {
        this.updatedAt = LocalDateTime.now();
    }
}
