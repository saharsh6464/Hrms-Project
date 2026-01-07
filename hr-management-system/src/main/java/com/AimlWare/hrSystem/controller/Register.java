package com.AimlWare.hrSystem.controller;
import com.AimlWare.hrSystem.Dto.LoginDto;
import com.AimlWare.hrSystem.model.Employee;
import com.AimlWare.hrSystem.repo.EmployeeRepository;
import com.AimlWare.hrSystem.security.JwtService;
import com.AimlWare.hrSystem.security.MyUserDetailsService;
import com.AimlWare.hrSystem.service.EmpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.ApplicationContext;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RequestMapping("/api/")
@RestController
public class Register {


    @Autowired
    private EmpService service;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private MyUserDetailsService userDetailsService;

    @Autowired
    private EmployeeRepository emprepo;

    @Autowired
    ApplicationContext context;

    @PostMapping("register")
    public Employee create(@RequestBody Employee employee) {
        return service.save(employee);
    }

    @PostMapping("login")
    public LoginDto login(@RequestBody Map<String, String> authRequest) {
        String username = authRequest.get("username");
        String password = authRequest.get("password");


        Authentication authentication = context.getBean(AuthenticationManager.class).authenticate(
                new UsernamePasswordAuthenticationToken(username, password)
        );


        // Check if authentication was successful
        if (authentication.isAuthenticated()) {
            // Load UserDetails again to ensure all necessary data (like roles) is available
            // for JWT token generation, especially if some fields are lazy-loaded.
            UserDetails userDetails = userDetailsService.loadUserByUsername(username);

            // Generate the JWT token
            String token = jwtService.GenerateToken(username, userDetails);

            Optional<Employee> emp = emprepo.findByUsername(username);
            if(emp.isPresent()){
               Employee  obj = emp.get();
               LoginDto x = new LoginDto();
               x.setJwt(token);
               x.setRole(obj.getRole().getName());
               x.setEmployeeName(obj.getName());
               x.setEmployeeId(obj.getId());
                return x;
            } else {
                throw new RuntimeException("Employee not found: " + username);
            }
        } else {
            throw new RuntimeException("Authentication failed for user: " + username);
        }
    }
}
