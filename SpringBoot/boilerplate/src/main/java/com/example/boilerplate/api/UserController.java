package com.example.boilerplate.api;

import com.example.boilerplate.api.dto.UserDto;
import com.example.boilerplate.application.UserService;
import com.example.boilerplate.domain.User;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<User> list() {
        return userService.findAll();
    }

    @PostMapping
    public ResponseEntity<User> create(@Valid @RequestBody UserDto body) {
        User created = userService.create(body);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}
