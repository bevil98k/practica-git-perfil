
const rolActual = "Administrador";

const rolSecundario = "Invitado";


document.getElementById("estado-rol").textContent = "Rol : " + rolActual;
document.getElementById("btn-info").addEventListener("click", () => {
  alert("Perfil cargado correctamente");
});