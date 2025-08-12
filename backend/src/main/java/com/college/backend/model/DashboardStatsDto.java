package com.college.backend.model;

/**
 * A modern, immutable Data Transfer Object for dashboard statistics.
 * Using a record simplifies the code by auto-generating constructors, getters,
 * equals(), hashCode(), and toString() methods.
 */
public record DashboardStatsDto(long totalCourses, long totalUsers) {
}