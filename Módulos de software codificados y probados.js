SistemaGestionAcademicaWeb/

src/
 controlador/
       EstudianteServlet.java
 
  modelo/
      Estudiante.java

  dao/
        EstudianteDAO.java

WebContent/
  index.jsp
  registrar.jsp
  listar.jsp
  WEB-INF/
        web.xml



package modelo;

public class Estudiante {

    private int id;
    private String nombre;
    private String correo;
    private String programa;

    public Estudiante(int id, String nombre, String correo, String programa) {
        this.id = id;
        this.nombre = nombre;
        this.correo = correo;
        this.programa = programa;
    }

    public int getId() { return id; }
    public String getNombre() { return nombre; }
    public String getCorreo() { return correo; }
    public String getPrograma() { return programa; }
}





package dao;

import modelo.Estudiante;
import java.util.ArrayList;
import java.util.List;

public class EstudianteDAO {

    private static List<Estudiante> lista = new ArrayList<>();

    public void insertar(Estudiante e) {
        lista.add(e);
    }

    public List<Estudiante> listar() {
        return lista;
    }
}





package controlador;

import dao.EstudianteDAO;
import modelo.Estudiante;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.*;

import java.io.IOException;

@WebServlet("/EstudianteServlet")
public class EstudianteServlet extends HttpServlet {

    EstudianteDAO dao = new EstudianteDAO();

    // METODO GET
    protected void doGet(HttpServletRequest request,
                         HttpServletResponse response)
            throws ServletException, IOException {

        request.setAttribute("lista", dao.listar());

        request.getRequestDispatcher("listar.jsp")
                .forward(request, response);
    }

    // METODO POST
    protected void doPost(HttpServletRequest request,
                          HttpServletResponse response)
            throws ServletException, IOException {

        int id = Integer.parseInt(request.getParameter("id"));
        String nombre = request.getParameter("nombre");
        String correo = request.getParameter("correo");
        String programa = request.getParameter("programa");

        Estudiante estudiante =
                new Estudiante(id, nombre, correo, programa);

        dao.insertar(estudiante);

        response.sendRedirect("EstudianteServlet");
    }
}

//Formulario HTML con JSP


<%@ page contentType="text/html;charset=UTF-8" %>

<html>
<head>
<title>Registrar Estudiante</title>
</head>

<body>

<h2>Registro de Estudiante</h2>

<form action="EstudianteServlet" method="post">

ID:<br>
<input type="text" name="id"><br>

Nombre:<br>
<input type="text" name="nombre"><br>

Correo:<br>
<input type="text" name="correo"><br>

Programa:<br>
<input type="text" name="programa"><br><br>

<input type="submit" value="Registrar">

</form>

<br>
<a href="EstudianteServlet">Ver estudiantes</a>

</body>
</html>




//JSP para listar estudiantes



<%@ page contentType="text/html;charset=UTF-8" %>
<%@ page import="java.util.List" %>
<%@ page import="modelo.Estudiante" %>

<html>
<head>
<title>Lista de estudiantes</title>
</head>

<body>

<h2>Lista de Estudiantes</h2>

<table border="1">

<tr>
<th>ID</th>
<th>Nombre</th>
<th>Correo</th>
<th>Programa</th>
</tr>

<%
List<Estudiante> lista =
(List<Estudiante>) request.getAttribute("lista");

for(Estudiante e : lista){
%>

<tr>
<td><%= e.getId() %></td>
<td><%= e.getNombre() %></td>
<td><%= e.getCorreo() %></td>
<td><%= e.getPrograma() %></td>
</tr>

<%
}
%>

</table>

<br>
<a href="registrar.jsp">Registrar nuevo</a>

</body>
</html>


//Pagina principal


<html>
<head>
<title>Sistema de Gestión Académica</title>
</head>

<body>

<h1>Sistema de Gestión Académica</h1>

<a href="registrar.jsp">Registrar estudiante</a>

</body>
</html>



//Archivo web xml



<web-app xmlns="https://jakarta.ee/xml/ns/jakartaee"
version="5.0">

<welcome-file-list>
<welcome-file>index.jsp</welcome-file>
</welcome-file-list>

</web-app>
