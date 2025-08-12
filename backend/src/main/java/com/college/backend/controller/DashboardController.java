package com.college.backend.controller;

import com.college.backend.model.DashboardStatsDto;
import com.college.backend.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.college.backend.repository.CourseRepository;


import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/api/dashboard")
@Tag(name = "Dashboard", description = "Operations related to Dashboard stats")
public class DashboardController {

    private final CourseRepository courseRepository;
    private final UserRepository userRepository;

    // ✅ Use constructor injection for dependencies. It's a best practice.
    public DashboardController(CourseRepository courseRepository, UserRepository userRepository) {
        this.courseRepository = courseRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/stats")
    @Operation(summary = "Get dashboard statistics", description = "Returns summary stats like total number of courses")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved dashboard stats")
    public ResponseEntity<DashboardStatsDto> getStats() {
        long totalCourses = courseRepository.count();
        long totalUsers = userRepository.count();

        DashboardStatsDto stats = new DashboardStatsDto(totalCourses, totalUsers);
        return ResponseEntity.ok(stats);
    }
}
