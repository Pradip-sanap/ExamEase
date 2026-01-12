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
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
 

import jakarta.persistence.OneToMany;

import jakarta.persistence.JoinColumn;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "Exams")
public class Exam {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "ExamID")
	private int examid;
	
	@Column(name = "ExamName")
	private String examname;
	
	@Column(name = "ExamDuration")
	private int examduration;
	
	@Column(name = "ExamTime")
	private String examtime;
	
	@ManyToOne
	@JoinColumn(name = "CourseID")
	private Course course;
	
	@OneToMany(mappedBy = "exam" , cascade = CascadeType.ALL, fetch=FetchType.EAGER, orphanRemoval = true)
//	@JsonIgnore
	private List<Question> questions;
	
	@OneToMany(mappedBy = "exam", cascade = CascadeType.ALL)
//	@JsonIgnore
    private List<ExamToUser> examUsers;

	@Override
	public String toString() {
		for (Question question : questions) {
			System.out.println(question.getQuestion());
		}
		return "Exam [examid=" + examid + ", examname=" + examname + ", examduration=" + examduration + ", examtime="
				+ examtime + ", course=" + course + "]";
	}

	

	
	
	
	
}
