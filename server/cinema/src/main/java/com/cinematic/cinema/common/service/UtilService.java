package com.cinematic.cinema.common.service;

import org.springframework.stereotype.Service;

@Service
public class UtilService {
    private static int MAX_SLUG_LENGTH = 25;

    public String generateSlug(String title) {
        String sanitized = title.toLowerCase()
                .trim()
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-+|-+$", "");

        if (sanitized.length() > MAX_SLUG_LENGTH) {
            sanitized = sanitized.substring(0, MAX_SLUG_LENGTH).replaceAll("-+$", "");
        }
        return sanitized;
    }
}
