package com.cinematic.cinema.movies.dto;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.cinematic.cinema.movies.enums.Genre;
import com.cinematic.cinema.movies.enums.Language;
import com.cinematic.cinema.movies.enums.MovieCertification;
import com.cinematic.cinema.movies.enums.MovieStatus;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class MovieRequest {
    @NotBlank
    private String title;

    @NotBlank
    private String tagline;

    private String overview;

    // vertical image
    private MultipartFile poster;

    // detail page backdrop image
    private List<MultipartFile> backDrop;

    private LocalDate releaseDate;

    private Integer runtime;

    private MovieStatus status;

    private List<Genre> genres = new ArrayList<>();

    private MovieCertification certification;

    private Language originalLanguage;

    private List<Language> DubbedLanguages = new ArrayList<>();

    private Boolean promoted = false;

    private String trailerUrl;

    private Integer interestCount = 0;
}
