/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package repository;

import java.util.List;
import model.LecturaEnty;
import org.springframework.web.bind.annotation.*;

/**
 *
 * @author edgar
 */
@RestController
@RequestMapping("/api/lecturas")
public class ControllerLectura {
    private final LecturaService service;

    public ControllerLectura(LecturaService service) {
        this.service = service;
    }

    @GetMapping("/api/lecturas")
    public List<LecturaEnty> listar() {

        return service.obtenerTodas();
    }

    @GetMapping("/api/lecturas/ultima")
    public LecturaEnty ultima() {

        return service.obtenerUltima();
    }
}
