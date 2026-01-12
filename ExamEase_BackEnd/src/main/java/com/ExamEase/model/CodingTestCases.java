package com.ExamEase.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "CodingTestCases")
public class CodingTestCases {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "TestId")
	private int testid;
	
	@Column(name = "Input")
	private String input;
	
	@Column(name = "Output")
	private String output;
	
	@ManyToOne
	@JoinColumn(name="question_id") 
	private CodingQuestion questions;
	
	@Column(name = "Passed")
    private boolean passed;	 

}
