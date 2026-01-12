package com.ExamEase.controller;

 

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ExamEase.DTO.QuestionDTO;
import com.ExamEase.model.Question;
import com.ExamEase.service.ExamService;
import com.ExamEase.service.QuestionService;


class CopyImage{
	
	public void copyImage(String imageName) {
		String sourcePath = "C:\\Users\\manavp\\Pictures\\Screenshots\\"+imageName; // Path to the source image file
//		String destinationPath = "C:\\Users\\pradips\\Desktop\\Project Major\\Manav Code\\NOV_Java_Group-6\\ExamEase_Frontend\\src\\assets\\image\\Questions\\"+imageName; // Path to the destination folder
		String destinationPath = "C:\\Users\\manavp\\Desktop\\NOV_Java_Group-6\\ExamEase_Frontend\\src\\assets\\image\\Questions\\"+imageName; // Path to the destination folder
		try {
			// Create Path objects for source and destination files
			Path source = Paths.get(sourcePath);
			Path destination = Paths.get(destinationPath);
			
			// Copy the file from source to destination
			Files.copy(source, destination);
			
			System.out.println("File copied successfully.");
		} catch (IOException e) {
			e.printStackTrace();
		}
	}
	 

	
}

@RestController
@RequestMapping("/question")
@CrossOrigin(origins = "http://localhost:4200")
public class QuestionController {
	
	@Autowired
	private QuestionService questionService;
	
	@Autowired
	private ExamService examService;
	
	@PostMapping(path = "addQuestion/{examid}")
	public ResponseEntity<QuestionDTO> addQuestion(@RequestBody QuestionDTO questionDTO, @PathVariable int examid){
		System.out.println(questionDTO);
		
//		if(questionDTO.getImageName()!=null) {
//			CopyImage obj = new CopyImage();
//			obj.copyImage(questionDTO.getImageName());
//		}
		
		return new ResponseEntity<QuestionDTO>(questionService.addQuestion(questionDTO, examid), HttpStatus.OK);
		
	}
	
	@PostMapping(path = "addMultipleQuestions/{examid}")
	public ResponseEntity<List<QuestionDTO>> addQuestions(@RequestBody List<QuestionDTO> questionDTOList, @PathVariable("examid") int examid) {
	    List<QuestionDTO> addedQuestions = new ArrayList<>();
	    for (QuestionDTO questionDTO : questionDTOList) {
	        addedQuestions.add(questionService.addQuestion(questionDTO, examid));
	    }
	    return new ResponseEntity<>(addedQuestions, HttpStatus.OK);
	}

	
	
	@GetMapping(path = "getAllQuestions")
	public ResponseEntity<List<QuestionDTO>> getAllQuestions(){
		return new ResponseEntity<List<QuestionDTO>>(questionService.getAllQuestions(), HttpStatus.OK);
	}
	
	
	
	@GetMapping(path = "getAllQuestionsForLibrary")
	public ResponseEntity<List<QuestionDTO>> getAllQuestionsForLibrary(){
		
		Set<String> seen = new HashSet<>();
        List<QuestionDTO> uniqueQuestions = new ArrayList<>();
        List<QuestionDTO> allQues = questionService.getAllQuestions();
        for (QuestionDTO question : allQues) {
            if (!seen.contains(question.getQuestion())) {
                uniqueQuestions.add(question);
                seen.add(question.getQuestion());
            }
        }
//        return uniqueQuestions;
		return new ResponseEntity<List<QuestionDTO>>(uniqueQuestions, HttpStatus.OK);
	}
	
	@GetMapping(path = "getQuestionById/{qid}")
	public ResponseEntity<QuestionDTO> getQuestionById(@PathVariable int qid){
		return new ResponseEntity<QuestionDTO>(questionService.getQuestionById(qid), HttpStatus.OK);
	}
	
	@GetMapping(path = "getQuestionsByExamid/{examid}")
	public ResponseEntity<List<QuestionDTO>> getQuestionsByExamid(@PathVariable int examid){
		return new ResponseEntity<List<QuestionDTO>>(questionService.getQuestionsByExamid(examid), HttpStatus.OK);
	}
	
	@DeleteMapping(path = "deleteQuestionById/{qid}")
	public ResponseEntity<String> deleteQuestionById(@PathVariable("qid") int qid){
		String mesg = "";
		if(questionService.deleteQuestionById(qid)) {
			mesg = "Delete Done.";
		}else {
			mesg = "Delete Unsuccessful.";
		}
		
		return new ResponseEntity<String>(mesg, HttpStatus.OK);
	} 	 
}
