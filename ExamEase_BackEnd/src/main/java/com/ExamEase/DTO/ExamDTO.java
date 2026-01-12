package com.ExamEase.DTO;
 
import java.util.List;

import com.ExamEase.model.Course;
import com.fasterxml.jackson.annotation.JsonIgnore;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data 
@NoArgsConstructor
@AllArgsConstructor 
public class ExamDTO { 
	private int examid; 
	private String examname; 
	private int examduration;  
	private String examtime;  
	private Course course; 
	private List<QuestionDTO> questions;
	@JsonIgnore
	private List<ExamToUserDTO> examUsers;

	@Override
	public String toString() {
		for (QuestionDTO question : questions) {
			System.out.println(question.getQuestion());
		}
		return "Exam [examid=" + examid + ", examname=" + examname + ", examduration=" + examduration + ", examtime="
				+ examtime + ", course=" + course + "]";
	}

	

	
	
	
	
}
