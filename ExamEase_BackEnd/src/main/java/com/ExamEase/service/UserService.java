package com.ExamEase.service;

import java.util.List;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.ExamEase.DTO.UserDTO;
import com.ExamEase.model.User;
import com.ExamEase.repository.UserRepository;

@Service
public class UserService {
	@Autowired
	private UserRepository userRepository;

	@Autowired
	private ModelMapper modelMapper;
	@Autowired
	private BCryptPasswordEncoder passwordEncoder;

	public UserDTO saveUser(UserDTO userDTO) {
		if (userDTO == null) {
			throw new IllegalArgumentException("User cannot be null");
		}
		// Encrypt the password before saving
		String encryptedPassword = passwordEncoder.encode(userDTO.getPassword());
		User user = modelMapper.map(userDTO, User.class);
		user.setPassword(encryptedPassword);
		userRepository.save(user);
		return modelMapper.map(user, UserDTO.class);
	}

	public boolean isEmailExists(String email) {
		return userRepository.existsByEmail(email);
	}

	public UserDTO getUserByEmail(String email) {
		User user = userRepository.findByEmail(email);
		return user != null ? modelMapper.map(user, UserDTO.class) : null;
	}

	public void resetPassword(String email, String newPassword) {
		String encryptedPassword = passwordEncoder.encode(newPassword);
		User user = userRepository.findByEmail(email);
		user.setPassword(encryptedPassword);
		userRepository.save(user);
	}

	public void updateUserProfile(UserDTO userProfileDto) {
		User user = userRepository.findByEmail(userProfileDto.getEmail());
		if (user != null) {
			user.setFullName(userProfileDto.getFullName());
			user.setUsername(userProfileDto.getUsername());
			user.setPhone(userProfileDto.getPhone());
			userRepository.save(user);
		} else {
			// Handle user not found error
			throw new RuntimeException("User not found");
		}
	}

	public List<UserDTO> getAllUsers() {
		List<User> allUsers = userRepository.findAll();

		return allUsers.stream().map(user -> modelMapper.map(user, UserDTO.class)).collect(Collectors.toList());

	}

	public UserDTO getUserById(int userid) {
		User user = userRepository.findUserByUserId(userid);
		return modelMapper.map(user, UserDTO.class);
	}
	 
	public UserDTO addUser(UserDTO userDTO) {
		User user = modelMapper.map(userDTO, User.class);
		user = userRepository.save(user);
		return modelMapper.map(user, UserDTO.class);
	}
	
	public UserDTO getUserByName(String fullName) {
	    User user = userRepository.findByFullName(fullName);
	    return user != null ? modelMapper.map(user, UserDTO.class) : null;
	}
}
