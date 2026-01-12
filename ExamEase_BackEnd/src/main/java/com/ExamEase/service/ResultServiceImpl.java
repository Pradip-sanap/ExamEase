package com.ExamEase.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ExamEase.DTO.ExamDTO;
import com.ExamEase.DTO.ResultDTO;
import com.ExamEase.DTO.UserDTO;
import com.ExamEase.model.Exam;
import com.ExamEase.model.Result;
import com.ExamEase.repository.ExamRepository;
import com.ExamEase.repository.ResultRepository;

@Service
public class ResultServiceImpl implements ResultService{
	
	@Autowired
	private ResultRepository resultRepository;
	
	@Autowired
	private ExamService examService;
	
	@Autowired
	private ModelMapper modelMapper;

	@Override
	public List<ResultDTO> getAllResult() {
		
		  
		 List<Result> result = resultRepository.findAll();
		 
		 
		 
		 
		return  result.stream().map(obj -> modelMapper.map(obj, ResultDTO.class)).collect(Collectors.toList());
	}
	
	@Override
	public List<ResultDTO> getUserResult(String fullName) {
		 List<Result> result = resultRepository.findByStudentname(fullName);
		return result.stream().map(obj -> modelMapper.map(obj, ResultDTO.class)).collect(Collectors.toList());
	}
	

	@Override
	public void saveResult(Result result) {
	    resultRepository.save(result);
	}@Override
	public List<ResultDTO> getReportCard() {
	    List<Result> results = resultRepository.findAll();
	    return results.stream()
	            .map(result -> modelMapper.map(result, ResultDTO.class))
	            .collect(Collectors.toList());
	}

	public List<ResultDTO> getAllResultByExamId(int examid) {
		ExamDTO examobj =  examService.getExamById(examid);
		
		String examName = examobj.getExamname().trim();
//		System.out.println(examName);
//		System.out.println("Java Basic");
		
//		List<Result> result = resultRepository.findByExamname(examName); 
//		System.out.println(result);
//		return  result.stream().map(obj -> modelMapper.map(obj, ResultDTO.class)).collect(Collectors.toList());
		
//		if(examName.equalsIgnoreCase("Java Basic") ) {
//			System.out.println("Matching...........");
//			
//		}
//		
		List<Result> result = resultRepository.findAllByExamname(examName);
		
//		System.out.println(result);
		
		return  result.stream().map(obj -> modelMapper.map(obj, ResultDTO.class)).collect(Collectors.toList());
		
		 
	}
	
	

}
