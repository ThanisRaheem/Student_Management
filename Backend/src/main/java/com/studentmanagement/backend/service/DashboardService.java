package com.studentmanagement.backend.service;

import com.studentmanagement.backend.dto.DashboardResponse;
import com.studentmanagement.backend.dto.StudentResponse;
import com.studentmanagement.backend.model.Student;
import com.studentmanagement.backend.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final StudentRepository studentRepository;
    private final StudentService studentService;

    public DashboardService(StudentRepository studentRepository, StudentService studentService) {
        this.studentRepository = studentRepository;
        this.studentService = studentService;
    }

    public DashboardResponse getDashboardSummary() {
        long totalStudents = studentRepository.count();
        long maleStudents = studentRepository.countByGenderIgnoreCase("Male");
        long femaleStudents = studentRepository.countByGenderIgnoreCase("Female");

        List<Student> recentStudents = studentRepository.findTop5ByOrderByCreatedAtDesc();
        List<StudentResponse> recentlyAddedStudents = recentStudents.stream()
                .map(studentService::mapToStudentResponse)
                .collect(Collectors.toList());

        return DashboardResponse.builder()
                .totalStudents(totalStudents)
                .maleStudents(maleStudents)
                .femaleStudents(femaleStudents)
                .recentlyAddedStudents(recentlyAddedStudents)
                .build();
    }
}
