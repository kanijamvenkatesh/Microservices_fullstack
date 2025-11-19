package com.venky;



import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.venky.JwtUtil; // same JwtUtil you created

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public String login(@RequestBody Map<String, String> body) {
        return jwtUtil.generateToken(body.get("username"), body.get("role"));
    }

}
