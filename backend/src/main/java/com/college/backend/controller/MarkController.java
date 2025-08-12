package com.college.backend.controller;

import com.college.backend.dto.MarkDTO;
import com.college.backend.model.Mark;
import com.college.backend.repository.MarkRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/marks")
public class MarkController {

    private final MarkRepository markRepository;

    public MarkController(MarkRepository markRepository) {
        this.markRepository = markRepository;
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('STUDENT','FACULTY')")
    @Operation(summary = "Get all marks with student and subject details")
    @ApiResponse(responseCode = "200", description = "Successfully retrieved marks")
    public ResponseEntity<List<MarkDTO>> getAllMarks() {
        List<Mark> marks = markRepository.findAll();

        List<MarkDTO> dtoList = marks.stream()
                .map(mark -> new MarkDTO(
                        mark.getId(),
                        mark.getStudent().getEmail(),  // or getStudent().getName() if you have it
                        mark.getSubject(),
                        mark.getMarksObtained(),
                        mark.getTotalMarks()
                )).collect(Collectors.toList());

        return ResponseEntity.ok(dtoList);
    }
}
