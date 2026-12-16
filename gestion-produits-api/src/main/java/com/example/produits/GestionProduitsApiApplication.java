package com.example.produits;

import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

import java.util.List;

@SpringBootApplication
public class GestionProduitsApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(GestionProduitsApiApplication.class, args);
    }

    /** Insère 5 produits de test au démarrage. */
    @Bean
    CommandLineRunner seed(ProductRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.saveAll(List.of(
                        new Product("Clavier", 150.0),
                        new Product("Souris", 80.0),
                        new Product("Écran 24 pouces", 1200.0),
                        new Product("Casque audio", 350.0),
                        new Product("Webcam HD", 250.0)
                ));
            }
        };
    }
}
