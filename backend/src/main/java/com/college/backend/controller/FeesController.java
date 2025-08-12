package com.college.backend.controller;

import com.college.backend.model.Fees;
import com.college.backend.repository.FeesRepository;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/fees")
@Tag(name = "Fees", description = "Manage student fee records")
public class FeesController {

    private final FeesRepository feesRepository;

    // ✅ Use constructor injection for consistency and best practices.
    public FeesController(FeesRepository feesRepository) {
        this.feesRepository = feesRepository;
    }

    @GetMapping
    @Operation(summary = "Get all fee records", description = "Returns a list of all fee records.")
    public ResponseEntity<List<Fees>> getAllFees() {
        List<Fees> fees = feesRepository.findAll();
        return ResponseEntity.ok(fees);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get a fee record by ID", description = "Returns a single fee record by its ID.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved fee record"),
        @ApiResponse(responseCode = "404", description = "Fee record not found")
    })
    public ResponseEntity<Fees> getFeeById(@PathVariable Long id) {
        return feesRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @Operation(summary = "Add a new fee record", description = "Creates a new fee record.")
    @ApiResponse(responseCode = "201", description = "Fee record created successfully")
    public ResponseEntity<Fees> addFee(@RequestBody Fees fees) {
        Fees savedFee = feesRepository.save(fees);
        return new ResponseEntity<>(savedFee, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update a fee record", description = "Updates an existing fee record by its ID.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "200", description = "Fee record updated successfully"),
        @ApiResponse(responseCode = "404", description = "Fee record not found")
    })
    public ResponseEntity<Fees> updateFee(@PathVariable Long id, @RequestBody Fees updatedFee) {
        return feesRepository.findById(id)
            .map(fee -> {
                fee.setStudentName(updatedFee.getStudentName());
                fee.setCourseName(updatedFee.getCourseName());
                fee.setAmountPaid(updatedFee.getAmountPaid());
                fee.setTotalAmount(updatedFee.getTotalAmount());
                Fees savedFee = feesRepository.save(fee);
                return ResponseEntity.ok(savedFee);
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a fee record", description = "Deletes a fee record by its ID.")
    @ApiResponses(value = {
        @ApiResponse(responseCode = "204", description = "Fee record deleted successfully"),
        @ApiResponse(responseCode = "404", description = "Fee record not found")
    })
    public ResponseEntity<Void> deleteFee(@PathVariable Long id) {
        if (feesRepository.existsById(id)) {
            feesRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
