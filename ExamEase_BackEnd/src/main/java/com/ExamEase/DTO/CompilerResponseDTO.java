package com.ExamEase.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

import com.ExamEase.model.CodingTestCases;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CompilerResponseDTO {
    private List<CodingTestCases> testCases;
    private String actualOutput;
}
