package com.college.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "marks")
public class Mark {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int marksObtained;
    private int totalMarks;
    private String subject;

    @ManyToOne
    @JoinColumn(name = "student_id")
    private User student; // or your student entity

    // Getters and setters
    public Long getId() { return id; }
    public int getMarksObtained() { return marksObtained; }
    public void setMarksObtained(int marksObtained) { this.marksObtained = marksObtained; }
    public int getTotalMarks() { return totalMarks; }
    public void setTotalMarks(int totalMarks) { this.totalMarks = totalMarks; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public User getStudent() { return student; }
    public void setStudent(User student) { this.student = student; }
}
