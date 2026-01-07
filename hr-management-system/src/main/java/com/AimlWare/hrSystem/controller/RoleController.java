package com.AimlWare.hrSystem.controller;
import com.AimlWare.hrSystem.model.Role;
import com.AimlWare.hrSystem.service.RoleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/roles")
public class RoleController {
    @Autowired private RoleService service;

    @GetMapping
    public List<Role> getAll() {
        return service.findAll();
    }

    @GetMapping("{id}")
    public ResponseEntity<Role>getById(@PathVariable("id") int id){
        Optional<Role> r = service.findById(id);
        if(r.isPresent()){
            return ResponseEntity.ok(r.get());
        }else{
            return ResponseEntity.notFound().build();
        }
    }


    @PostMapping
    public Role create(@RequestBody Role role) {
        return service.save(role);
    }


    }
