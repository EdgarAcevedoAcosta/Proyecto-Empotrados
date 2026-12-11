/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package repository;

import java.util.List;
import model.Alerta;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 *
 * @author edgar
 */
public interface AlertaRepository extends JpaRepository<Alerta, Long>{
    List<Alerta> findByOrderByIdDesc();
}
