package com.ExamEase;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.verifyNoInteractions;
import static org.mockito.Mockito.verifyNoMoreInteractions;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.*;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.Mockito;
import org.mockito.MockitoAnnotations;
import org.modelmapper.ModelMapper;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.test.context.ContextConfiguration;

import com.ExamEase.DTO.UserDTO;
import com.ExamEase.model.User;
import com.ExamEase.repository.UserRepository;
import com.ExamEase.service.UserService;

@SpringBootTest
@ContextConfiguration(classes = {ExamEaseBackEndApplication.class})
class ExamEaseBackEndApplicationTests {
	
	@Mock
	private UserRepository userRepository;
	
	 @Mock
	 private BCryptPasswordEncoder passwordEncoder;
	 
	 @Mock
	 private ModelMapper modelMapper;
	 
	 @InjectMocks
	 private UserService userService;


	@Test
	void contextLoads() {
	}
	
	@Test
    void testSaveUser() {
        // Mocking data
        UserDTO userDTO = new UserDTO();
        userDTO.setFullName("John Doe");
        userDTO.setUsername("johndoe");
        userDTO.setEmail("johndoe@example.com");
        userDTO.setPhone("1234567890");
        userDTO.setPassword("testPassword");
        userDTO.setUserId(1);

        User user = new User();
        user.setFullName("John Doe");
        user.setUsername("johndoe");
        user.setEmail("johndoe@example.com");
        user.setPhone("1234567890");
        user.setPassword("testPassword");
        user.setUserId(1);

        when(passwordEncoder.encode(userDTO.getPassword())).thenReturn("encryptedPassword");
        when(modelMapper.map(userDTO, User.class)).thenReturn(user);
        when(modelMapper.map(user, UserDTO.class)).thenReturn(userDTO);

        // Calling the method
        UserDTO savedUserDTO = userService.saveUser(userDTO);

        // Verifying interactions
        verify(passwordEncoder).encode("testPassword");
        verify(modelMapper).map(userDTO, User.class);
        verify(modelMapper).map(user, UserDTO.class);
        verify(userRepository).save(user);

        // Assertions
        Assertions.assertNotNull(savedUserDTO);
        Assertions.assertEquals(userDTO.getUserId(), savedUserDTO.getUserId());
        Assertions.assertEquals(userDTO.getFullName(), savedUserDTO.getFullName());
        Assertions.assertEquals(userDTO.getUsername(), savedUserDTO.getUsername());
        Assertions.assertEquals(userDTO.getEmail(), savedUserDTO.getEmail());
        Assertions.assertEquals(userDTO.getPhone(), savedUserDTO.getPhone());
        Assertions.assertEquals("encryptedPassword", user.getPassword()); // Ensure password is encrypted in user object
        Assertions.assertEquals(userDTO.getExamUsers(), savedUserDTO.getExamUsers());
    }
	
	@Test
    void testIsEmailExists_WhenExists() {
        String email = "test@example.com";
        when(userRepository.existsByEmail(email)).thenReturn(true);
        boolean result = userService.isEmailExists(email);
        verify(userRepository).existsByEmail(email);
        Assertions.assertTrue(result);
    }
	
	@Test
    public void testUpdateUserProfile_WhenUserExists() {
        // Mocking data
        UserDTO userProfileDto = new UserDTO();
        userProfileDto.setEmail("test@example.com");
        userProfileDto.setFullName("John Doe");
        userProfileDto.setUsername("johndoe");
        userProfileDto.setPhone("1234567890");

        User existingUser = new User();
        existingUser.setEmail("test@example.com");

        when(userRepository.findByEmail(userProfileDto.getEmail())).thenReturn(existingUser);

        // Calling the method
        userService.updateUserProfile(userProfileDto);

        // Verifying interactions
        verify(userRepository).findByEmail(userProfileDto.getEmail());
        verify(userRepository).save(existingUser);

        // Assertions
        Assertions.assertEquals(userProfileDto.getFullName(), existingUser.getFullName());
        Assertions.assertEquals(userProfileDto.getUsername(), existingUser.getUsername());
        Assertions.assertEquals(userProfileDto.getPhone(), existingUser.getPhone());
    }

    @Test
    public void testUpdateUserProfile_WhenUserNotFound() {
        // Mocking data
        UserDTO userProfileDto = new UserDTO();
        userProfileDto.setEmail("nonexistent@example.com");
        userProfileDto.setFullName("John Doe");
        userProfileDto.setUsername("johndoe");
        userProfileDto.setPhone("1234567890");

        when(userRepository.findByEmail(userProfileDto.getEmail())).thenReturn(null);

        // Calling the method and expecting an exception
        Assertions.assertThrows(RuntimeException.class, () -> {
            userService.updateUserProfile(userProfileDto);
        });

        // Verifying interactions
        verify(userRepository).findByEmail(userProfileDto.getEmail());
        // Ensure that userRepository.save() is not called
        verify(userRepository, never()).save(any(User.class));
    }

}
