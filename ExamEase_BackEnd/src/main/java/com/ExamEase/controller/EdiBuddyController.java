package com.ExamEase.controller;

import java.io.BufferedReader;
import java.io.File;
import java.io.IOException;
import java.io.InputStreamReader;
import java.nio.file.Files;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ExamEase.DTO.EdiBuddyDTO;

@RestController
@RequestMapping("/ediBuddy")
@CrossOrigin(origins = "http://localhost:4200")
public class EdiBuddyController {
	@PostMapping("/compileCode")
    public ResponseEntity<String> compileCode(@RequestBody EdiBuddyDTO codeRequest) {
        String output = compile(codeRequest.getCode(), codeRequest.getLanguage());
        return new ResponseEntity<String>(output,HttpStatus.OK);
    }
	
	private String compile(String code, String language) {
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
	            case "python":
	            	File pythonFile = new File("C:\\Users\\manavp\\Desktop\\Demo\\python\\Main.py");
	                Files.write(pythonFile.toPath(), code.getBytes());

	                // Execute the Python code
	                processBuilder = new ProcessBuilder("python", "Main.py");
	                processBuilder.directory(new File("C:\\Users\\manavp\\Desktop\\Demo\\python")); // Set working directory
	                process = processBuilder.start();
	                break;
	            default:
	                output.append("Unsupported language");
	                break;
	        }

	        if (process != null) {
	            
	            
	            // Wait for the compilation process to finish
	            int exitValue = process.waitFor();
	            
	            if (exitValue == 0) {
	            	if (language.equals("java")) {
	                    // If the language is Java, execute the compiled program
	                    processBuilder = new ProcessBuilder("java", "Main");
	                    processBuilder.directory(new File("C:\\Users\\manavp\\Desktop\\Demo\\java")); // Set working directory
	                    process = processBuilder.start();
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
	                    
	                    // Read the output of the executed C++ program
	                    BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
	                    String line;
	                    while ((line = reader.readLine()) != null) {
	                        output.append(line).append("\n");
	                    }
	                }
	            	else if(language.equals("c")) {
	            		processBuilder = new ProcessBuilder("C:\\Users\\manavp\\Desktop\\Demo\\c\\Main.exe");
	                    processBuilder.directory(new File("C:\\Users\\manavp\\Desktop\\Demo\\c")); // Set working directory
	                    process = processBuilder.start();

	                    // Read the output of the executed C program
	                    BufferedReader reader = new BufferedReader(new InputStreamReader(process.getInputStream()));
	                    String line;
	                    while ((line = reader.readLine()) != null) {
	                        output.append(line).append("\n");
	                    }
	            	}
	            	else {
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
	        e.printStackTrace(); // Print the stack trace for debugging
	    } finally {
	        // Ensure that the process is destroyed after use
	        if (process != null) {
	            process.destroy();
	        }
	    }
	    return output.toString();
	}

}
