package com.ExamEase.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import jakarta.persistence.JoinColumn;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "Questions")
public class Question {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "QuestionID")
	private int questionid;
	
	@Column(name = "Question", length = 1000)
	private String question;
	
	@Column(name = "Option1")
	private String option1;
	
	@Column(name = "Option2")
	private String option2;
	
	@Column(name = "Option3")
	private String option3;
	
	@Column(name = "Option4")
	private String option4;
	
	@Column(name = "Answer")
	private int ans;
	
	@Column(name = "Marks")
	private int marks;
	
	@Column(name = "Image")
	private String imageName;
	
	@ManyToOne
	@JoinColumn(name="examID") 
	private Exam exam;

	@Override
	public String toString() {
		return "Question [questionid=" + questionid + ", question=" + question + ", option1=" + option1 + ", option2="
				+ option2 + ", option3=" + option3 + ", option4=" + option4 + ", ans=" + ans + ", marks=" + marks
				+ ", exam=" + exam + "]";
	}

	

	
	
	
}
