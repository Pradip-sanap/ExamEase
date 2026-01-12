package com.ExamEase.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "result")
public class Result {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "ResultID")
	private int resultid;

	@Column(name = "StudentName")
	private String studentname;

	@Column(name = "ExamName")
	private String examname;

	@Column(name = "MarksObtained")
	private int marksobtained;

	@Column(name = "TotalMarks")
	private int totalmarks;

	@Column(name = "Percentage")
	private float percentage;
	
	@Column(name = "Grade")
	private String grade;
	
	@Column(name = "Remarks")
	private String remarks;

	@Column(name = "Status")
	private String status;
	
}
