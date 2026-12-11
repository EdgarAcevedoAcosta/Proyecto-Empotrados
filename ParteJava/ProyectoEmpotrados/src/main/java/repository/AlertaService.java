/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package repository;

import java.util.List;
import model.Alerta;
import org.springframework.stereotype.Service;

/**
 *
 * @author edgar
 */
@Service
public class AlertaService {
    
    private final AlertaRepository repository;

    public AlertaService(AlertaRepository repository) {
        this.repository = repository;
    }

    public List<Alerta> obtenerTodas() {

        return repository.findByOrderByIdDesc();
    }
}
