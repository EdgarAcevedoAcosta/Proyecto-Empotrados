/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package repository;

import java.util.List;

import model.LecturaEnty;
import org.springframework.stereotype.Service;

/**
 *
 * @author edgar
 */
@Service
public class LecturaService {
    private final LecturaRepository repository;

    public LecturaService(LecturaRepository repository) {
        this.repository = repository;
    }

    public List<LecturaEnty> obtenerTodas() {

        return repository.findAll();
    }

    public LecturaEnty obtenerUltima() {

        return repository.findTopByOrderByIdDesc();
    }
}
