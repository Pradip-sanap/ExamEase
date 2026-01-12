package com.ExamEase.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping; 
import org.springframework.web.bind.annotation.RestController;


import com.ExamEase.DTO.UserDTO;
import com.ExamEase.service.UserService; 

@RestController
@RequestMapping("/user")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {
	
	@Autowired
	private UserService userService; 

	@GetMapping(path = "getAllUsers")
	public ResponseEntity<List<UserDTO>> getAllUsers(){
		return new ResponseEntity<List<UserDTO>>(userService.getAllUsers(), HttpStatus.OK);
	}
	@GetMapping(path = "getUserById/{userid}")
	public ResponseEntity<UserDTO> getUserById(@PathVariable("userid") int userid){
		return new ResponseEntity<UserDTO>(userService.getUserById(userid), HttpStatus.OK);
	}
	
	@PostMapping(path = "addUser")
	public ResponseEntity<UserDTO> addUser(@RequestBody UserDTO userDTO){
		return new ResponseEntity<UserDTO>(userService.addUser(userDTO), HttpStatus.OK);
	}
}
