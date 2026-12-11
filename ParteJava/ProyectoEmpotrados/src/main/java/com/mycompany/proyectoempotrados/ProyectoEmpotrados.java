/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 */

package com.mycompany.proyectoempotrados;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

/**
 *
 * @author edgar
 */
@SpringBootApplication(scanBasePackages = {"com.mycompany.proyectoempotrados", "repository"})
@EntityScan(basePackages = "model")
@EnableJpaRepositories(basePackages = "repository")
public class ProyectoEmpotrados {

    public static void main(String[] args) {
        SpringApplication.run(
            ProyectoEmpotrados.class,args);
    }
}
