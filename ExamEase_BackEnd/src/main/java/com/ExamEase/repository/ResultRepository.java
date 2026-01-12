package com.ExamEase.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.ExamEase.model.Result;
import com.ExamEase.model.User;

import jakarta.transaction.Transactional;

public interface ResultRepository  extends JpaRepository<Result, Integer>{
	List<Result> findByStudentname(String studentname);
	
	 
	
	List<Result> findAll();


	List<Result> findResultByExamname(String examName);



	List<Result> findAllByExamname(String examName);
}
