package com.studentmanagement.backend.service;

import com.studentmanagement.backend.dto.PagedResponse;
import com.studentmanagement.backend.dto.StudentRequest;
import com.studentmanagement.backend.dto.StudentResponse;
import com.studentmanagement.backend.exception.DuplicateResourceException;
import com.studentmanagement.backend.exception.ResourceNotFoundException;
import com.studentmanagement.backend.model.Student;
import com.studentmanagement.backend.repository.StudentRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public StudentResponse createStudent(StudentRequest request) {
        if (studentRepository.existsByStudentId(request.getStudentId())) {
            throw new DuplicateResourceException("Student ID already exists: " + request.getStudentId());
        }

        if (studentRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("Email already exists: " + request.getEmail());
        }

        Student student = Student.builder()
                .studentId(request.getStudentId())
                .fullName(request.getFullName())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .course(request.getCourse())
                .age(request.getAge())
                .gender(request.getGender())
                .address(request.getAddress())
                .registrationDate(LocalDate.now())
                .build();

        Student savedStudent = studentRepository.save(student);
        return mapToStudentResponse(savedStudent);
    }

    public PagedResponse<StudentResponse> getAllStudents(int page, int size, String sortBy, String direction) {
        Sort sort = direction.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Student> studentPage = studentRepository.findAll(pageable);
        return mapToPagedResponse(studentPage);
    }

    public StudentResponse getStudentById(String id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
        return mapToStudentResponse(student);
    }

    public StudentResponse updateStudent(String id, StudentRequest request) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));

        if (studentRepository.existsByStudentIdAndIdNot(request.getStudentId(), id)) {
            throw new DuplicateResourceException("Student ID already exists: " + request.getStudentId());
        }

        if (studentRepository.existsByEmailAndIdNot(request.getEmail(), id)) {
            throw new DuplicateResourceException("Email already exists: " + request.getEmail());
        }

        student.setStudentId(request.getStudentId());
        student.setFullName(request.getFullName());
        student.setEmail(request.getEmail());
        student.setPhoneNumber(request.getPhoneNumber());
        student.setCourse(request.getCourse());
        student.setAge(request.getAge());
        student.setGender(request.getGender());
        student.setAddress(request.getAddress());

        Student updatedStudent = studentRepository.save(student);
        return mapToStudentResponse(updatedStudent);
    }

    public void deleteStudent(String id) {
        if (!studentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Student not found with ID: " + id);
        }
        studentRepository.deleteById(id);
    }

    public PagedResponse<StudentResponse> searchStudents(String keyword, int page, int size, String sortBy, String direction) {
        Sort sort = direction.equalsIgnoreCase("desc") ? Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);

        Page<Student> studentPage = studentRepository.searchStudents(keyword != null ? keyword.trim() : "", pageable);
        return mapToPagedResponse(studentPage);
    }

    public StudentResponse mapToStudentResponse(Student student) {
        return StudentResponse.builder()
                .id(student.getId())
                .studentId(student.getStudentId())
                .fullName(student.getFullName())
                .email(student.getEmail())
                .phoneNumber(student.getPhoneNumber())
                .course(student.getCourse())
                .age(student.getAge())
                .gender(student.getGender())
                .address(student.getAddress())
                .registrationDate(student.getRegistrationDate())
                .createdAt(student.getCreatedAt())
                .updatedAt(student.getUpdatedAt())
                .build();
    }

    private PagedResponse<StudentResponse> mapToPagedResponse(Page<Student> page) {
        List<StudentResponse> content = page.getContent().stream()
                .map(this::mapToStudentResponse)
                .collect(Collectors.toList());

        return PagedResponse.<StudentResponse>builder()
                .content(content)
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .last(page.isLast())
                .build();
    }
}
