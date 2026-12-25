package com.cinematic.cinema.theaters.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.cinematic.cinema.common.service.FileStorageService;
import com.cinematic.cinema.common.service.UtilService;
import com.cinematic.cinema.exception.ResourceNotFoundException;
import com.cinematic.cinema.theaters.dto.CityRequest;
import com.cinematic.cinema.theaters.model.City;
import com.cinematic.cinema.theaters.repository.CityRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CityService {
    private final CityRepository cityRepository;
    private final FileStorageService fileStorageService;
    private final UtilService utilService;

    private final String DIRECTORY = "city";

    public List<City> getCities() {
        return cityRepository.findAll();
    }

    public City getCity(Long id) {
        return cityRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("City not found"));
    }

    public City addCity(CityRequest request) {
        boolean exists = cityRepository.existsByNameIgnoreCase(request.getName());
        if (exists) {
            throw new ResourceNotFoundException("City with name already exists");
        }

        String slug = utilService.generateSlug(request.getName());

        City city = new City();
        city.setName(request.getName());
        city.setSlug(slug);
        city.setState(request.getState());
        city.setCountry(request.getCountry());
        city.setPopular(Boolean.TRUE.equals(request.getPopular()));
        city.setActive(request.getActive() == null || request.getActive());

        // upload image
        String fileName = fileStorageService.storeFile(request.getIcon(), DIRECTORY);
        city.setIcon(fileName);

        return cityRepository.save(city);
    }

    public City updateCity(Long id, CityRequest request) {
        City city = cityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("City not found"));

        city.setName(request.getName());

        String slug = utilService.generateSlug(request.getName());
        city.setSlug(slug);

        city.setState(request.getState());
        if (request.getCountry() != null) city.setCountry(request.getCountry());
        if (request.getPopular() != null) city.setPopular(request.getPopular());
        if (request.getActive() != null) city.setActive(request.getActive());

        // Only replace the stored icon if a new file was uploaded
        if (request.getIcon() != null && !request.getIcon().isEmpty()) {
            String fileName = fileStorageService.storeFile(request.getIcon(), DIRECTORY);
            city.setIcon(fileName);
        }

        return cityRepository.save(city);
    }

    public void deleteCity(Long id) {
        City city = cityRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("City not found"));

        String icon = city.getIcon();
        if (icon != null) {
            fileStorageService.deleteFile(icon, DIRECTORY);
        }

        cityRepository.delete(city);
    }
}
