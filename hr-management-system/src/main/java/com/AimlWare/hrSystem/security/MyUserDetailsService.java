package com.AimlWare.hrSystem.security;

import com.AimlWare.hrSystem.model.Employee;
import com.AimlWare.hrSystem.repo.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class MyUserDetailsService implements UserDetailsService {
    @Autowired
    private EmployeeRepository repo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<Employee> employee = repo.findByUsername(username);
        if(!employee.isPresent()){
            System.out.println("User Not found");
            throw new UsernameNotFoundException("User 404");
        }
        return new UserPrincipal(employee.get());
    }

}
