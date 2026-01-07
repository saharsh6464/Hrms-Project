package com.AimlWare.hrSystem.security;
import com.AimlWare.hrSystem.model.Employee;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

/**
 * UserPrincipal implements Spring Security's UserDetails interface.
 * It acts as an adapter between your Employee entity and Spring Security's
 * authentication and authorization mechanisms.
 *
 * This class is NOT a Spring-managed bean, so @Autowired is not used here.
 * The Employee object is passed in via the constructor.
 */
public class UserPrincipal implements UserDetails {

    // Employee entity that this UserPrincipal represents
    private Employee employee;

    /**
     * Constructor to initialize UserPrincipal with an Employee object.
     * @param employee The Employee entity from your database.
     */
    public UserPrincipal(Employee employee){
        System.out.println("");
        this.employee = employee;
    }

    /**
     * Returns the authorities (roles) granted to the user.
     * Spring Security expects roles to be prefixed with "ROLE_".
     * Ensures that the role is not null before attempting to get its name.
     *
     * @return A collection of GrantedAuthority objects representing the user's roles.
     */
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        List<GrantedAuthority> authorities = new ArrayList<>();
        // Check if employee and its role are not null to prevent NullPointerExceptions
        // If 'role' is lazy-loaded, accessing employee.getRole() here will trigger its loading.
        // Ensure your MyUserDetailsService either eagerly fetches the role or the session
        // is still open when this method is called.
        if (employee != null && employee.getRole() != null && employee.getRole().getName() != null) {
            authorities.add(new SimpleGrantedAuthority("ROLE_" + employee.getRole().getName()));
        } else {
            // Log a warning if the role is missing, which could indicate a data or loading issue.
            // In a real application, consider using a proper logger (e.g., SLF4J with Logback/Log4j2)
            // instead of System.err.
            System.err.println("Warning: Employee role is null or not loaded for user: " +
                    (employee != null ? employee.getUsername() : "unknown"));
        }
        return authorities;
    }


    public Employee getEmployee() {
        return employee;
    }
    @Override
    public String getPassword() {
        return employee.getPassword();
    }

    @Override
    public String getUsername() {
        // FIX: This must return the username, not the password.
        return employee.getUsername();
    }


    @Override
    public boolean isAccountNonExpired() {
        return true;
    }


    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }


    @Override
    public boolean isEnabled() {
        return true;
    }
}
