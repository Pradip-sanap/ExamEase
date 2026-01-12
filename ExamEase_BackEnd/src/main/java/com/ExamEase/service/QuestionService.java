package com.ExamEase.service;

import java.util.List;

import com.ExamEase.DTO.QuestionDTO;
import com.ExamEase.model.Question;

public interface QuestionService {
	public QuestionDTO addQuestion(QuestionDTO question, int examid);
	
	public List<QuestionDTO> getAllQuestions();
	
	public boolean deleteQuestionById(int qid);
	
	public QuestionDTO getQuestionById(int qid);
	
	public List<QuestionDTO> getQuestionsByExamid(int eid);
	
	
	
//	public QuestionDTO getQuestionById(int qid);
//	
//	public List<Question> fetchAllQuestion();;
//	
//	public boolean deleteQuestionById(int qid);
//	
//	public List<Question> fetchAllQuestionByExamId(int eid);
}
