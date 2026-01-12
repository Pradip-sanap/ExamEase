package com.ExamEase.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ExamEase.DTO.LearnDTO;
import com.ExamEase.model.Learn;
import com.ExamEase.repository.LearnRepository;

@Service
public class LearnService {
	
	@Autowired
	private LearnRepository learnRepository;
	 @Autowired
    private ModelMapper modelMapper;
	 
	 
	 public LearnDTO addCourse(LearnDTO learnDTO) {
		 System.out.println("In Service");
	        Learn learn = modelMapper.map(learnDTO, Learn.class);
	        Learn savedLearn = learnRepository.save(learn);
	        System.out.println(savedLearn.getName());
	        return modelMapper.map(savedLearn, LearnDTO.class);
	    }
	 
	 public List<LearnDTO> showPythonCourse() {
	        List<Learn> pythonCourses = learnRepository.findByTopic("Python");
	        return mapLearnListToLearnDTOList(pythonCourses);
	    }
	 
	 public List<LearnDTO> showJavaCourses() {
		    List<Learn> javaCourses = learnRepository.findByTopic("Java");
		    return mapLearnListToLearnDTOList(javaCourses);
		}

		public List<LearnDTO> showDotNetCourses() {
		    List<Learn> dotNetCourses = learnRepository.findByTopic("Dot Net");
		    return mapLearnListToLearnDTOList(dotNetCourses);
		}

		public List<LearnDTO> searchCourses(String query) {
	        List<Learn> matchingCourses = new ArrayList<>();
	        if (Objects.nonNull(query) && !query.isEmpty()) {
	            matchingCourses.addAll(learnRepository.findByInstructorOrNameOrTopicContainingIgnoreCase(query));
	        }
	        return mapLearnListToLearnDTOList(matchingCourses);
	    }
		
	    private List<LearnDTO> mapLearnListToLearnDTOList(List<Learn> learnList) {
	        return learnList.stream()
	                        .map(learn -> modelMapper.map(learn, LearnDTO.class))
	                        .collect(Collectors.toList());
	    }
	    
}
