package com.cinematic.cinema.theaters.controller;

import org.springframework.web.bind.annotation.RestController;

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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.cinematic.cinema.theaters.dto.CityRequest;
import com.cinematic.cinema.theaters.model.City;
import com.cinematic.cinema.theaters.service.CityService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/theaters/city")
@RequiredArgsConstructor
public class CityController {
    private final CityService citySerice;

    @GetMapping("/")
    public List<City> getCities() {
        return citySerice.getCities();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<City> getCity(@PathVariable Long id) {
        City city = citySerice.getCity(id);
        return ResponseEntity.status(HttpStatus.FOUND).body(city);
    }

    @PostMapping(value = "/add", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<City> addCity(@Valid @ModelAttribute CityRequest request) {
        City newCity = citySerice.addCity(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(newCity);
    }

    @PutMapping(value = "/update/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<City> updateCity(@Valid @ModelAttribute CityRequest request, @PathVariable Long id) {
        City updatedCity = citySerice.updateCity(id, request);
        return ResponseEntity.status(HttpStatus.ACCEPTED).body(updatedCity);
    }

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String> deleteCity(@PathVariable Long id) {
        citySerice.deleteCity(id);
        return ResponseEntity.status(HttpStatus.OK).body("City deleted successfully");
    }
}
