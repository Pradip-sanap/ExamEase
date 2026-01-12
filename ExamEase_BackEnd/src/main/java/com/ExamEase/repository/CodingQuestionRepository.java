package com.ExamEase.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ExamEase.model.CodingQuestion;

@Repository
public interface CodingQuestionRepository extends JpaRepository<CodingQuestion, Integer>{
	CodingQuestion findByExam_Mockid(int examId);
}
