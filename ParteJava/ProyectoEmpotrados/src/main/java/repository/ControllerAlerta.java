/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package repository;

import java.util.List;
import model.Alerta;
import org.springframework.web.bind.annotation.*;

/**
 *
 * @author edgar
 */
@RestController
@RequestMapping("/api/alertas")
public class ControllerAlerta {
    private final AlertaService service;
    public ControllerAlerta(AlertaService service) {
        this.service = service;
    }
    
    @GetMapping(/api/alertas"")
    public List<Alerta> listar() {

        return service.obtenerTodas();
    }
}
