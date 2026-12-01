package com.cinematic.auth.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cinematic.auth.dto.request.LoginRequest;
import com.cinematic.auth.dto.request.SignupRequest;
import com.cinematic.auth.dto.response.SignupResponse;
import com.cinematic.auth.enums.Role;
import com.cinematic.auth.exception.UserNotFoundException;
import com.cinematic.auth.model.User;
import com.cinematic.auth.repository.UserRepository;
import com.cinematic.auth.service.util.JwtService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestBody @Valid SignupRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: Email is already in use!");
        }

        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: Username is already taken!");
        }

        Role assignedRole = (request.getRole() != null) ? request.getRole() : Role.USER;

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(assignedRole);
        userRepository.save(user);

        String token = jwtService.generateToken(
                user.getEmail(),
                user.getRole().name());

        return ResponseEntity.ok(
                new SignupResponse(user.getUsername(), user.getEmail(), token));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody @Valid LoginRequest request) {
        System.out.println("login request");

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new UserNotFoundException("User not found! Please check email"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new BadCredentialsException("Invalid Password");
        }

        String token = jwtService.generateToken(user.getEmail(), user.getRole().name());

        // we can reuse SignupResponse for this as well
        return ResponseEntity.ok(new SignupResponse(user.getUsername(), user.getEmail(), token));
    }
}
