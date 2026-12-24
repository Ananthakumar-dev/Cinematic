package com.cinematic.cinema.movies.service;

import org.springframework.stereotype.Service;

import com.cinematic.cinema.common.service.FileStorageService;
import com.cinematic.cinema.movies.repository.MovieRepository;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@Service
public class MovieService {
    private final MovieRepository movieRepository;
    private final FileStorageService FileStorageService;
}
