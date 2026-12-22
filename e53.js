function departamentos(){
    var xhttp = new XMLHttpRequest(); //Creamos un nuevo obj XML
    xhttp.onreadystatechange = function(){
        if (this.readyState == 4 && this.status == 200){
            document.getElementById("contenido").innerHTML = "Contenido " + this.response;
            var dept = JSON.parse(this.responseText); //Convierte el json a JavaScript
            var tab = document.createElement("table"); //Creamos la tabla en la que pondremos los datos
            tab.classList.add("tabla-estilo");
            var filCabec = document.createElement("tr");
                var cabecera = document.createElement("th"); cabecera.innerHTML = "Codigo"; filCabec.appendChild(cabecera);
                var cabecera = document.createElement("th"); cabecera.innerHTML = "Nombre"; filCabec.appendChild(cabecera);
                var cabecera = document.createElement("th"); cabecera.innerHTML = "Jefe"; filCabec.appendChild(cabecera);
                var cabecera = document.createElement("th"); cabecera.innerHTML = "Presupuesto"; filCabec.appendChild(cabecera);
                var cabecera = document.createElement("th"); cabecera.innerHTML = "Ciudad"; filCabec.appendChild(cabecera);
               tab.appendChild(filCabec);
            var campos = ["CodDept", "Nombre", "nJefe", "Presupuesto", "Ciudad"];
            for (var i = 0; i < dept.length; i++){
                var fila = document.createElement("tr");
                for (var j = 0; j < campos.length; j++){
                    var celda = document.createElement("td");
                    var valor = dept[i][campos[j]];
                    celda.innerHTML = (valor !== null) ? valor : "";
                    fila.appendChild(celda);
                }
                tab.appendChild(fila);
            }
            var contenedor = document.getElementById("contenido");
            contenedor.innerHTML = ""; //Limpia el contenido que ya hubiera antes de insertar la tabla
            contenedor.appendChild(tab);
                
   
        }
    };
    xhttp.open("GET", "e53.php", true);
    xhttp.send();
    return false;
}

