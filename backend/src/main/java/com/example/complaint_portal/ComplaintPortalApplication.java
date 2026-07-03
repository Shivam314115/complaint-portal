package com.example.complaint_portal;

import com.example.complaint_portal.auth.config.JwtProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(JwtProperties.class)
public class ComplaintPortalApplication {

	public static void main(String[] args) {
		SpringApplication.run(ComplaintPortalApplication.class, args);
	}

}
