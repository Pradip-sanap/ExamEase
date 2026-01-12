package com.ExamEase.DTO;

import com.ExamEase.model.CodingQuestion;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class MockDTO {
	private String code;
    private String language;
    private CodingQuestion codingQuestion;
}
