package com.ExamEase.model;
import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "CodingMock")
public class CodingMock {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "MockID")
	private int mockid;
	
	@Column(name = "MockName")
	private String mockname;
	
	@Column(name = "MockDescription")
	private String mockdescription;
	
	@Column(name = "MockDfficulty")
	private String mockdifficulty;
	
	@OneToMany(mappedBy = "exam" , cascade = CascadeType.ALL, fetch=FetchType.EAGER, orphanRemoval = true)
	private List<CodingQuestion> questions;
}
