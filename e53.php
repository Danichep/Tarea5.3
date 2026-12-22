<?php
        $conexion = 'mysql:dbname=empresa;host=127.0.0.1';
        $usuario = 'root';
        $clave = '';
        $bd = new PDO($conexion, $usuario, $clave);
        $sql = "SELECT d.CodDept, d.Nombre,"
                . "coalesce ((Select CONCAT (e1.Nombre, ' ', e1.Apellido1)"
                . "from empleados e1 where e1.CodEmple = d.Jefe), '') as nJefe,"
                . "d.Presupuesto, d.Ciudad FROM departamentos d ORDER BY d.Nombre";
        $resul = $bd->query($sql);
        $array = iterator_to_array($resul);
        $json = json_encode($array);
        echo $json;
    
