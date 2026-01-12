package com.ExamEase.DTO;

 
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data 
@NoArgsConstructor
@AllArgsConstructor 
public class ResultDTO { 
	private int resultid;
	private String studentname; 
	private String examname; 
	private int marksobtained; 
	private int totalmarks; 
	private float percentage; 
	private String grade; 
	private String remarks; 
	private String status;
	
}
