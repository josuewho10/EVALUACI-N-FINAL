package pe.edu.unac.evaluacion.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class AuthDtos {
    private AuthDtos() {}
    public record RegisterRequest(@NotBlank @Size(max=120) String name, @NotBlank @Email @Size(max=180) String email,
                                  @NotBlank @Size(min=8, max=72) String password) {}
    public record LoginRequest(@NotBlank @Email String email, @NotBlank String password) {}
    public record UserResponse(Long id, String name, String email, String role) {
        static UserResponse from(AppUser user) { return new UserResponse(user.getId(), user.getName(), user.getEmail(), user.getRole()); }
    }
    public record AuthResponse(String token, String tokenType, UserResponse user) {
        static AuthResponse of(String token, AppUser user) { return new AuthResponse(token, "Bearer", UserResponse.from(user)); }
    }
}
