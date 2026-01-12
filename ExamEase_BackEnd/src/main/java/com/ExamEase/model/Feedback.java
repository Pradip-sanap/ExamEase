package com.ExamEase.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name="FeedbackDetails")
public class Feedback {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	int feedId;
	String clarity_of_questions;
	String test_interface;
	String code_editor; 
	String skill_assessment;
	String comments;
}
