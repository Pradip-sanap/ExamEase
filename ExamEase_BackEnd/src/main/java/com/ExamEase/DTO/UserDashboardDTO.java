package com.ExamEase.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data 
@NoArgsConstructor
@AllArgsConstructor 
public class UserDashboardDTO {
	int examsize;
	int appearedexam;
	String performance;
}
