package pe.edu.unac.evaluacion.auth;

import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {
    private final AppUserRepository users;
    private final PasswordEncoder encoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwt;
    public AuthService(AppUserRepository users, PasswordEncoder encoder, AuthenticationManager authenticationManager, JwtService jwt) {
        this.users = users; this.encoder = encoder; this.authenticationManager = authenticationManager; this.jwt = jwt;
    }
    public AuthDtos.AuthResponse register(AuthDtos.RegisterRequest request) {
        String email = request.email().trim().toLowerCase();
        if (users.existsByEmail(email)) throw new ResponseStatusException(HttpStatus.CONFLICT, "El correo ya está registrado");
        AppUser user = users.save(new AppUser(request.name().trim(), email, encoder.encode(request.password())));
        return AuthDtos.AuthResponse.of(jwt.createToken(user), user);
    }
    public AuthDtos.AuthResponse login(AuthDtos.LoginRequest request) {
        String email = request.email().trim().toLowerCase();
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, request.password()));
        AppUser user = users.findByEmail(email).orElseThrow();
        return AuthDtos.AuthResponse.of(jwt.createToken(user), user);
    }
}
