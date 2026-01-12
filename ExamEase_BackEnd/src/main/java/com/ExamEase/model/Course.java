package com.ExamEase.model;
 
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.persistence.CascadeType;
import jakarta.persistence.OneToMany; 

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "Courses")
public class Course {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "CourseID")
	private int courseid;
	
	@Column(name = "CourseName")
	private String coursename;
	
	@Column(name = "CourseDiscription")
	private String coursedescription;
	 
	@OneToMany(mappedBy = "course" , cascade = CascadeType.ALL,fetch = FetchType.EAGER, orphanRemoval = true)
	@JsonIgnore
	private List<Exam> exams;

	@Override
	public String toString() {
		for (Exam exam : exams) {
			System.out.println(exam.getExamname());
		}
		return "Course [courseid=" + courseid + ", coursename=" + coursename + ", coursedescription="
				+ coursedescription + "]";
	}

	

	
	
	
}
