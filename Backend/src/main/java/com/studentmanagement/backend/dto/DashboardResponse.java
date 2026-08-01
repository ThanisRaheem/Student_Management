package com.studentmanagement.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardResponse {

    private long totalStudents;
    private long maleStudents;
    private long femaleStudents;
    private List<StudentResponse> recentlyAddedStudents;
}
