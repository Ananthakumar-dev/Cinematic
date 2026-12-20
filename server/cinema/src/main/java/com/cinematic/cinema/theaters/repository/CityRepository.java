package com.cinematic.cinema.theaters.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.cinematic.cinema.theaters.model.City;

public interface CityRepository extends JpaRepository<City, Long> {
    boolean existsByNameIgnoreCase(String name);
}
