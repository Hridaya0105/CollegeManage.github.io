package com.college.backend.controller;

import com.college.backend.model.Course;
import com.college.backend.repository.CourseRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@Tag(name = "Courses", description = "Operations related to Courses")
public class CourseController {

    private final CourseRepository courseRepository;

    public CourseController(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    // ✅ Everyone logged in (student or faculty) can view all courses
    @GetMapping
    @PreAuthorize("hasAnyRole('FACULTY', 'STUDENT')")
    @Operation(summary = "Get all courses", description = "Returns a list of all available courses")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved list")
    public ResponseEntity<List<Course>> getAllCourses() {
        List<Course> courses = courseRepository.findAll();
        return ResponseEntity.ok(courses);
    }

    // ✅ Everyone logged in (student or faculty) can view a single course
    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('FACULTY', 'STUDENT')")
    @Operation(summary = "Get a course by ID", description = "Returns a single course by its ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved course"),
        @ApiResponse(responseCode = "404", description = "Course not found")
    })
    public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
        return courseRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // 🚫 Only faculty can add
    @PostMapping
    @PreAuthorize("hasRole('FACULTY')")
    @Operation(summary = "Add a new course", description = "Adds a course to the database")
    @ApiResponse(responseCode = "201", description = "Course created successfully")
    public ResponseEntity<Course> addCourse(@RequestBody Course course) {
        Course savedCourse = courseRepository.save(course);
        return new ResponseEntity<>(savedCourse, HttpStatus.CREATED);
    }

    // 🚫 Only faculty can update
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('FACULTY')")
    @Operation(summary = "Update a course", description = "Updates the details of a course by ID")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Course updated successfully"),
        @ApiResponse(responseCode = "404", description = "Course not found")
    })
    public ResponseEntity<Course> updateCourse(@PathVariable Long id, @RequestBody Course updatedCourse) {
        return courseRepository.findById(id)
            .map(course -> {
                course.setName(updatedCourse.getName());
                course.setCode(updatedCourse.getCode());
                course.setInstructor(updatedCourse.getInstructor());
                Course savedCourse = courseRepository.save(course);
                return ResponseEntity.ok(savedCourse);
            })
            .orElse(ResponseEntity.notFound().build());
    }

    // 🚫 Only faculty can delete
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('FACULTY')")
    @Operation(summary = "Delete a course", description = "Deletes a course by its ID")
    @ApiResponse(responseCode = "204", description = "Course deleted successfully")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        if (courseRepository.existsById(id)) {
            courseRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
