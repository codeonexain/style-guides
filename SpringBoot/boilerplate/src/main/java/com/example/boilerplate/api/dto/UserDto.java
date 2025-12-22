package com.example.boilerplate.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record UserDto(
        @Email @NotBlank String email,
        @NotBlank String name
) {
}
