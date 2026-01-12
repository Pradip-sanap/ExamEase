package com.ExamEase.DTO;
 
import java.util.List;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor; 

@Data 
@NoArgsConstructor
@AllArgsConstructor 
public class CourseDTO { 
	private int courseid; 
	private String coursename; 
	private String coursedescription; 
	private List<ExamDTO> exams;

	@Override
	public String toString() {
		for (ExamDTO exam : exams) {
			System.out.println(exam.getExamname());
		}
		return "Course [courseid=" + courseid + ", coursename=" + coursename + ", coursedescription="
				+ coursedescription + "]";
	}
	
	
//	@OneToMany(mappedBy = "course" , cascade = CascadeType.ALL,fetch = FetchType.EAGER, orphanRemoval = true)


	

	
	
	
}
