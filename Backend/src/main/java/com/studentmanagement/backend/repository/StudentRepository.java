package com.studentmanagement.backend.repository;

import com.studentmanagement.backend.model.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends MongoRepository<Student, String> {

    Optional<Student> findByStudentId(String studentId);

    Optional<Student> findByEmail(String email);

    boolean existsByStudentId(String studentId);

    boolean existsByEmail(String email);

    boolean existsByStudentIdAndIdNot(String studentId, String id);

    boolean existsByEmailAndIdNot(String email, String id);

    @Query("{ '$or': [ " +
           "{ 'fullName': { '$regex': ?0, '$options': 'i' } }, " +
           "{ 'email': { '$regex': ?0, '$options': 'i' } }, " +
           "{ 'studentId': { '$regex': ?0, '$options': 'i' } }, " +
           "{ 'course': { '$regex': ?0, '$options': 'i' } } " +
           "] }")
    Page<Student> searchStudents(String keyword, Pageable pageable);

    long countByGenderIgnoreCase(String gender);

    List<Student> findTop5ByOrderByCreatedAtDesc();
}
