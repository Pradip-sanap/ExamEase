package com.ExamEase.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "UserDetails")
public class User {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "UserId")
	private int userId; // change name from userId to userid

	@Column(name = "FullName")
	private String fullName;

	@Column(name = "UserName")
	private String username;

	@Column(name = "Email")
	private String email;

	@Column(name = "PhoneNo")
	private String phone;

	@Column(name = "Password")
	private String password;
	
	@OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
	@JsonIgnore
	private List<ExamToUser> examUsers;

	@Override
	public String toString() {
		return "User [userId=" + userId + ", fullName=" + fullName + ", username=" + username + ", email=" + email
				+ ", phone=" + phone + ", password=" + password + "]";
	}
}
