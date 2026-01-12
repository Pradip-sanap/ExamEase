package com.ExamEase.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ExamEase.DTO.CourseDTO;
import com.ExamEase.DTO.ExamDTO;
import com.ExamEase.DTO.QuestionDTO;
import com.ExamEase.model.Course;
import com.ExamEase.model.Exam;
import com.ExamEase.model.Question;
import com.ExamEase.repository.ExamRepository;
import com.ExamEase.repository.QuestionRepository;

@Service
public class QuestionServiceImpl implements QuestionService{
	
	@Autowired
	private QuestionRepository questionRepository;
	
	@Autowired
	private ExamRepository examRepository;
	
	@Autowired
	private ModelMapper modelMapper;

	@Override
	public QuestionDTO addQuestion(QuestionDTO questionDTO, int examid) {
		Exam exam = examRepository.findExamByExamid(examid);
		
		Question question = modelMapper.map(questionDTO, Question.class);
		question.setExam(exam);
		question = questionRepository.save(question);
		
		if(question == null) {
			return null;
		}
		return modelMapper.map(question, QuestionDTO.class);
	}

	@Override
	public List<QuestionDTO> getAllQuestions() { 
		
		List<Question> questions = questionRepository.findAll();
		return questions.stream().map(employee -> modelMapper.map(employee, QuestionDTO.class)).collect(Collectors.toList());
	
		 
	}
	
	
	
//	public void deleteImage(String imageName) { 
//		String destinationPath = "C:\\Users\\manavp\\Desktop\\NOV_Java_Group-6\\ExamEase_Frontend\\src\\assets\\image\\Questions\\"+imageName; // Path to the destination folder
//		
//		System.out.println(destinationPath);
//		try { 
//			// Create a Path object for the image file
//            Path imageFilePath = Paths.get(destinationPath);
//
//            // Delete the image file
//            Files.delete(imageFilePath);
//
//            System.out.println("Image file deleted successfully.");
//		} catch (IOException e) {
//			e.printStackTrace();
//		}
//	}

	@Override
	public boolean deleteQuestionById(int qid) {
		Optional<Question>  optionalQuestion = questionRepository.findById(qid); 
        if (optionalQuestion.isPresent()) {
        	QuestionDTO obj = modelMapper.map(optionalQuestion.get(), QuestionDTO.class);
        	
//        	deleting image
//        	if(obj.getImageName()!=null) {
//        		deleteImage(obj.getImageName());
//        	}
        	
            questionRepository.delete(qid);
            return true;
        }
        return false;
	}

	@Override
	public QuestionDTO getQuestionById(int qid) {
	    Optional<Question> optionalQuestion = questionRepository.findById(qid);
	    if (optionalQuestion.isPresent()) {
	        return modelMapper.map(optionalQuestion.get(), QuestionDTO.class);
	    } else {
	        // Question with the given ID not found
	        return null; // or throw an exception, return ResponseEntity with HttpStatus.NOT_FOUND, etc.
	    }
	}

	@Override
	public List<QuestionDTO> getQuestionsByExamid(int eid) {
		List<Question> allQuestions = questionRepository.findQuestionByExam_Examid(eid);
		
		return allQuestions.stream().map(question -> modelMapper.map(question, QuestionDTO.class)).collect(Collectors.toList());
	}

	


}
