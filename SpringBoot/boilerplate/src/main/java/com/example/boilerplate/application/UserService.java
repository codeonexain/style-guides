package com.example.boilerplate.application;

import com.example.boilerplate.api.dto.UserDto;
import com.example.boilerplate.domain.User;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class UserService {

    private final List<User> users = Collections.synchronizedList(new ArrayList<>());
    private final AtomicLong idSequence = new AtomicLong(1);

    public List<User> findAll() {
        return List.copyOf(users);
    }

    public User create(UserDto dto) {
        User user = new User(idSequence.getAndIncrement(), dto.email(), dto.name());
        users.add(user);
        return user;
    }
}
