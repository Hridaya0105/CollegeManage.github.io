package com.college.backend.controller;

import org.springframework.http.HttpStatus;
import com.college.backend.model.LoginRequest;
import com.college.backend.model.RegisterRequest;
import com.college.backend.model.Role;
import com.college.backend.model.LoginResponse;
import com.college.backend.model.User;
import com.college.backend.repository.UserRepository;
import com.college.backend.security.JwtUtil;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;
import java.util.Set;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final Logger logger = LoggerFactory.getLogger(AuthController.class);

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserRepository userRepository, JwtUtil jwtUtil,
                          AuthenticationManager authenticationManager,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
        this.authenticationManager = authenticationManager;
        this.passwordEncoder = passwordEncoder;
    }

    @Operation(summary = "Register a new user")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "User registered successfully"),
        @ApiResponse(responseCode = "400", description = "Invalid user input"),
        @ApiResponse(responseCode = "409", description = "User already exists")
    })
    @PostMapping("/register")
    public ResponseEntity<String> register(@Valid @RequestBody RegisterRequest registerRequest) {
        logger.info("Register request received for email: {}", registerRequest.getEmail());
        try {
            Optional<User> existingUser = userRepository.findByEmail(registerRequest.getEmail());
            if (existingUser.isPresent()) {
                return ResponseEntity.status(HttpStatus.CONFLICT).body("User already exists!");
            }

            User newUser = new User();
            newUser.setEmail(registerRequest.getEmail());
            newUser.setPassword(passwordEncoder.encode(registerRequest.getPassword()));

            Role assignedRole;
            try {
                assignedRole = Role.valueOf(registerRequest.getRole().toUpperCase());
            } catch (Exception e) {
                logger.warn("Invalid role '{}', defaulting to STUDENT", registerRequest.getRole());
                assignedRole = Role.STUDENT;
            }
            newUser.setRoles(Set.of(assignedRole));

            userRepository.save(newUser);
            logger.info("User registered successfully with email: {}", newUser.getEmail());
            return ResponseEntity.ok("User registered successfully!");
        } catch (Exception e) {
            logger.error("Error during user registration: ", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Internal Server Error");
        }
    }

    @Operation(summary = "Login and get JWT token")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Login successful with JWT token"),
        @ApiResponse(responseCode = "401", description = "Invalid email, password, or role")
    })
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest loginRequest) {
        logger.info("Login attempt for email: {}", loginRequest.getEmail());

        try {
            // Authenticate user credentials (email + password)
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword())
            );
        } catch (AuthenticationException e) {
            logger.warn("Login failed for email: {}. Reason: {}", loginRequest.getEmail(), e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password!");
        }

        Optional<User> userOpt = userRepository.findByEmail(loginRequest.getEmail());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not found!");
        }

        User user = userOpt.get();

        // Validate role sent from client matches one of user's roles
        boolean roleMatch = user.getRoles().stream()
                .anyMatch(role -> role.name().equalsIgnoreCase(loginRequest.getRole()));
        if (!roleMatch) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Role does not match registered user role!");
        }

        // Generate JWT token including roles
        final String token = jwtUtil.generateTokenWithRoles(user.getEmail(), user.getRoles());

        // Return token and roles in response (roles can be sent as is or mapped to strings)
        return ResponseEntity.ok(new LoginResponse(token, user.getRoles()));
    }
}
