package com.ExamEase.service;

import java.util.List;

import com.ExamEase.DTO.ResultDTO;
import com.ExamEase.model.Result;

public interface ResultService {
	
	public List<ResultDTO> getAllResult();
	
	public List<ResultDTO> getUserResult(String fullName);
	
	public void  saveResult(Result result);
	
	public List<ResultDTO> getReportCard();
	
	
	public List<ResultDTO> getAllResultByExamId(int examid);

}
