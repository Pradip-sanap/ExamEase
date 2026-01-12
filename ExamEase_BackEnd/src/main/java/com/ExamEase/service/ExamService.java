package com.ExamEase.service;

import java.util.List;

import com.ExamEase.DTO.ExamDTO;
import com.ExamEase.DTO.ExamToUserDTO;
import com.ExamEase.model.Exam;
import com.ExamEase.model.ExamToUser;

public interface ExamService {
 
	public List<ExamDTO> getAllExams();
 	
	public ExamDTO addExamDetails(ExamDTO examDTO,int courseid);
	
	public boolean deleteExamById(int examid);
	
	public boolean updateExam(ExamDTO examDTO, int examId);
 	
	public ExamDTO getExamById(int eid);
	
	public List<ExamToUser> findByUserId(int userId);
	
	public List<ExamDTO> findExamsByCourseId(int courseId); 
	
 	
	public ExamToUserDTO saveStudentToExam(ExamToUserDTO examToUserDTO); 
	
	public List<ExamToUserDTO> getAssignStudents(int examid);
	
	public List<ExamToUserDTO> getAllAssignStudents();
//	public void saveStudentToExam(ExamToUser obj);
//	
	public List<ExamToUserDTO> getExamRelatedToStudent(int userId);
	
	public ExamDTO findExamByExamname(String examName);
	
	 void removeExamAfterSubmit(int examId, int userId);
}
