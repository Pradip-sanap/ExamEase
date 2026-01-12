package com.ExamEase.repository;
 

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.ExamEase.model.Exam;
import com.ExamEase.model.ExamToUser;

import jakarta.transaction.Transactional; 


public interface ExamRepository extends JpaRepository<Exam, Integer>{
	
	public Exam findExamByExamid(int examid);
	
	List<Exam> findExamByCourse_Courseid(int courseId);
	
	Exam findExamByExamname(String examName);
	
	@Transactional
    @Modifying
    @Query("DELETE FROM ExamToUser e WHERE e.exam.examid = :examId AND e.user.userId = :userId")
    void removeExamAfterSubmit(@Param("examId") int examId, @Param("userId") int userId);
	
	@Transactional
	@Modifying
	@Query(value="delete from Exam e where e.examid=:examid")
	void delete(@Param("examid") int examid);
	
//	public void addExam(Exam exam);
//	
//	public List<Exam> getAllExams();
//	
//	public boolean deleteExamById(int examid);
//	
//	public void updateExam(Exam exam);
//	
//	public Exam getExamById(int eid);
//	
//	public List<Exam> getExamByCourseId(int cid);
//	
//	public void saveStudentToExam(ExamToUser obj);
//	
//	public List<ExamToUser> getExamRelatedToStudent(int studid);
}
