package com.cinematic.cinema.theaters.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.cinematic.cinema.exception.ResourceNotFoundException;
import com.cinematic.cinema.theaters.model.City;
import com.cinematic.cinema.theaters.repository.CityRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CityService {
    private final CityRepository cityRepository;

    public List<City> getCities() {
        return cityRepository.findAll();
    }

    public City getCity(Long id) {
        return cityRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("City not found"));
    }

    public City addCity(City body) {
        boolean exists = cityRepository.existsByNameIgnoreCase(body.getName());
        if (exists) {
            throw new ResourceNotFoundException("City with name already exists");
        }

        // upload image
        

        return cityRepository.save(body);
    }

    public City updateCity(Long id, City body) {
        City city = cityRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("City not found"));
        
        return cityRepository.save(city);
    }

    public void deleteCity(Long id) {
        City city = cityRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("City not found"));
        cityRepository.delete(city);
    }
}
