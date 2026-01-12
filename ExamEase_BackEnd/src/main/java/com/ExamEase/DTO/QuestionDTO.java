package com.ExamEase.DTO;
 
import com.ExamEase.model.Exam;
import com.fasterxml.jackson.annotation.JsonIgnore;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data 
@NoArgsConstructor
@AllArgsConstructor 
public class QuestionDTO { 
	private int questionid; 
	private String question; 
	private String option1; 
	private String option2; 
	private String option3; 
	private String option4; 
	private int ans;
	private int marks;  
	private String imageName;

	@JsonIgnore
	private Exam exam;

	@Override
	public String toString() {
		return "Question [questionid=" + questionid + ", question=" + question + ", option1=" + option1 + ", option2="
				+ option2 + ", option3=" + option3 + ", option4=" + option4 + ", ans=" + ans + ", marks=" + marks
				+ ", exam=" + exam + "]";
	}

	

	
	
	
}
