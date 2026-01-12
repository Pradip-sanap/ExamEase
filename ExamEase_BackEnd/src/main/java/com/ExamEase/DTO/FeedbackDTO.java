package com.ExamEase.DTO;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FeedbackDTO {
	int feedId;
	int clarity_of_questions;
	int test_interface;
	int code_editor; 
	int skill_assessment;
	String comments;
	
	@Override
    public String toString() {
        return "FeedbackDTO{" +
                "feedId=" + feedId +
                ", clarity_of_questions=" + clarity_of_questions +
                ", Test_Interface=" + test_interface +
                ", code_editor=" + code_editor +
                ", skill_assessment=" + skill_assessment +
                ", comments='" + comments + '\'' +
                '}';
    }
}
