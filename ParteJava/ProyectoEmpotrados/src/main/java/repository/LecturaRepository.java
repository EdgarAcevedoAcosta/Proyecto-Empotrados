/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Classes/Class.java to edit this template
 */
package repository;


import model.LecturaEnty;
import org.springframework.data.jpa.repository.JpaRepository;
/**
 *
 * @author edgar
 */
public interface LecturaRepository extends JpaRepository<LecturaEnty, Long>{
    LecturaEnty findTopByOrderByIdDesc();
}
