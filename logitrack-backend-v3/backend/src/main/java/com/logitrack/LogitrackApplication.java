package com.logitrack;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class LogitrackApplication {
    public static void main(String[] args) {
        SpringApplication.run(LogitrackApplication.class, args);
        System.out.println("========================================");
        System.out.println("  LogiTrack Backend Running on :8080  ");
        System.out.println("========================================");
    }
}
