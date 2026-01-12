package com.ExamEase.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.ExamEase.model.Course;
import com.ExamEase.model.Question;

import jakarta.transaction.Transactional;

@Repository
public interface QuestionRepository extends JpaRepository<Question, Integer> {
	public void deleteById(int qid);

	public List<Question> findQuestionByExam_Examid(int examid);

	@Transactional
	@Modifying
	@Query(value = "delete from Question q where q.questionid=:qid")
	void delete(@Param("qid") int qid);
	
//	@Query(value = "delete from Question q where q.questionid=:qid")
//	@Query(value = "select q from Question q where limit :start, :end")
//	public List<Question> getAllQuestionsUsingLimit(@Param("start") int start, @Param("end") int end);
}
