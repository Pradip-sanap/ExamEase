package com.ExamEase.model;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "CodingQuestions")
public class CodingQuestion {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int questionid;
	
	@Column(name = "Question", length = 1000)
	private String question;
	
	@Column(name = "Problem", length = 1000)
	private String problem;
	
	@Column(name = "InputFormat")
	private String inputFormat;
	
	@Column(name = "OutputFormat")
	private String outputFormat;
	
	@Column(name = "Input", length = 1000)
	private String input;
	
	@Column(name = "Output", length = 1000)
	private String output;
	
	@Column(name = "Constaints", length = 1000)
	private String constraints;
	
	
	@JsonIgnore
	@ManyToOne
	@JoinColumn(name="examID")
	private CodingMock exam;
	
	@OneToMany(mappedBy = "questions" , cascade = CascadeType.ALL, fetch=FetchType.EAGER, orphanRemoval = true)
	@JsonIgnore
	private List<CodingTestCases> testCases;
}
