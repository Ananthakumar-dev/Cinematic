package com.cinematic.cinema.theaters.dto;

import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CityRequest {
    @NotBlank 
    private String name;

    @NotBlank
    private String state;

    private String country = "IN";

    private Boolean popular = false;

    private Boolean active = true;
    
    private MultipartFile icon;
}
