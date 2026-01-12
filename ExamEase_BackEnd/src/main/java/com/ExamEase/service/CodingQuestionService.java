package com.ExamEase.service;

import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStreamWriter;
import java.nio.file.Files;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ExamEase.DTO.CompilerResponseDTO;
import com.ExamEase.model.CodingQuestion;
import com.ExamEase.model.CodingTestCases;
import com.ExamEase.repository.CodingQuestionRepository;



@Service
public class CodingQuestionService {
	@Autowired
    private CodingQuestionRepository codingQuestionRepository;

    public CodingQuestion getCodingQuestionsByExamId(int examId) {
        return codingQuestionRepository.findByExam_Mockid(examId);
    }
    
    public List<CodingTestCases> getTestCasesForQuestion(int questionId) {
        Optional<CodingQuestion> codingQuestionOptional = codingQuestionRepository.findById(questionId);
        if (codingQuestionOptional.isPresent()) {
            CodingQuestion codingQuestion = codingQuestionOptional.get();
            return codingQuestion.getTestCases();
        }
        return List.of();
    }
    
    public CompilerResponseDTO compileAndTestCode(String code, String language, CodingQuestion codingQuestion) {
        List<CodingTestCases> testCases = getTestCasesForQuestion(codingQuestion.getQuestionid());
        StringBuilder actualOutputBuilder = new StringBuilder();

        for (CodingTestCases testCase : testCases) {
            String input = testCase.getInput();
            String expectedOutput = testCase.getOutput();
            String actualOutput = executeCode(code, language, input);

            // Compare actual and expected outputs, set passed flag, etc. (existing logic)
            if (actualOutput.trim().equals(expectedOutput.trim())) {
            	System.out.println("True");
                testCase.setPassed(true);
            } else {
            	System.out.println("False");
                testCase.setPassed(false);
            }
            actualOutputBuilder.append(actualOutput).append("\n");
        }

        return new CompilerResponseDTO(testCases, actualOutputBuilder.toString());
    }


    private String executeCode(String code, String language, String input) {
    	System.out.println(input);
    	StringBuilder output = new StringBuilder();
    	Process process = null;
        try {
        	ProcessBuilder processBuilder;
	        switch (language) {
		        case "c":
		        	// Save the C# code to a file named Main.cs
		        	File cFile = new File("C:\\Users\\manavp\\Desktop\\Demo\\c\\Main.c");
	                Files.write(cFile.toPath(), code.getBytes());

	                // Compile the C code
	                processBuilder = new ProcessBuilder("gcc", "-o", "Main", "Main.c");
	                processBuilder.directory(new File("C:\\Users\\manavp\\Desktop\\Demo\\c")); // Set working directory
	                process = processBuilder.start();
	                break;
	            case "java":
	                // Save the Java code to a file named Main.java
	                File javaFile = new File("C:\\Users\\manavp\\Desktop\\Demo\\java\\Main.java");
	                Files.write(javaFile.toPath(), code.getBytes());

	                // Compile the Java code
	                processBuilder = new ProcessBuilder("javac", "Main.java");
	                processBuilder.directory(new File("C:\\Users\\manavp\\Desktop\\Demo\\java")); // Set working directory
	                process = processBuilder.start();
	                break;
	            case "cpp":
	                // Save the C++ code to a file named Main.cpp
	                File cppFile = new File("C:\\Users\\manavp\\Desktop\\Demo\\c++\\Main.cpp");
	                Files.write(cppFile.toPath(), code.getBytes());

	                // Compile the C++ code
	                processBuilder = new ProcessBuilder("g++", "-o", "Main.exe", "Main.cpp");
	                processBuilder.directory(new File("C:\\Users\\manavp\\Desktop\\Demo\\c++")); // Set working directory
	                process = processBuilder.start();
	                break;
	            default:
	                output.append("Unsupported language");
	                break;
	        }
                if (process != null) {
    	            int exitValue = process.waitFor();
    	            
    	            if (exitValue == 0) {
    	            	if (language.equals("java")) {
    	            		
    	                    // If the language is Java, execute the compiled program
    	                    processBuilder = new ProcessBuilder("java", "Main");
    	                    processBuilder.directory(new File("C:\\Users\\manavp\\Desktop\\Demo\\java")); // Set working directory
    	                    process = processBuilder.start();
    	                    
    	                    BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(process.getOutputStream()));
    	                    writer.write(input);
    	                    writer.flush();
    	                    writer.close();
    	                    
    	                    // Read the output of the compilation process
    		                BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
    		                String line;
    		                while ((line = reader.readLine()) != null) {
    		                    output.append(line).append("\n");
    		                }
    	            	}
    	            	else if (language.equals("cpp")) {
    	                    // If the language is C++, execute the compiled program
    	                    processBuilder = new ProcessBuilder("C:\\Users\\manavp\\Desktop\\Demo\\c++\\Main.exe");
    	                    processBuilder.directory(new File("C:\\Users\\manavp\\Desktop\\Demo\\c++")); // Set working directory
    	                    process = processBuilder.start();
    	                    
    	                    BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(process.getOutputStream()));
    	                    writer.write(input);
    	                    writer.flush();
    	                    writer.close();
    	                    
    	                    // Read the output of the executed C++ program
    	                    BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
    	                    String line;
    	                    while ((line = reader.readLine()) != null) {
    	                        output.append(line).append("\n");
    	                    }
    	                }
    	            	else if(language.equals("c")) {
    	            		System.out.println("IN C");
    	            		
    	            		processBuilder = new ProcessBuilder("C:\\Users\\manavp\\Desktop\\Demo\\c\\Main.exe");
    	                    processBuilder.directory(new File("C:\\Users\\manavp\\Desktop\\Demo\\c")); // Set working directory
    	                    process = processBuilder.start();
    	            		
    	            		BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(process.getOutputStream()));
    	                    writer.write(input);
    	                    writer.flush();
    	                    writer.close();

    	                    // Read the output of the executed C program
    	                    BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
    	                    String line;
    	                    while ((line = reader.readLine()) != null) {
    	                        output.append(line).append("\n");
    	                    }
    	                    
    	            	}
    	            	else {
    	            		BufferedWriter writer = new BufferedWriter(new OutputStreamWriter(process.getOutputStream()));
    	                    writer.write(input);
    	                    writer.flush();
    	                    writer.close();
    	                    
    	                		BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
    	                        String line;
    	                        while ((line = reader.readLine()) != null) {
    	                            output.append(line).append("\n");
    	                        }
    	                	}
    	            	} else {
    	                // Read the error output
    	                BufferedReader errorReader = new BufferedReader(new InputStreamReader(process.getErrorStream()));
    	                String errorLine;
    	                while ((errorLine = errorReader.readLine()) != null) {
    	                    output.append(errorLine).append("\n");
    	                }
    	            }
                }
    	           	           
        
        } catch (IOException | InterruptedException e) {
            output.append("Error: ").append(e.getMessage());
        } finally {
            if (process != null) {
                process.destroy();
            }
        }
        
        return output.toString();
    }
}
