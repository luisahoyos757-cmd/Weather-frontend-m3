function mostrarDetalle(ciudad, temp, humedad, viento, sensacion, pronostico) {
  document.getElementById("nombre-ciudad").innerText = ciudad;
  document.getElementById("temp").innerText = "Temperatura: " + temp;
  document.getElementById("humedad").innerText = "Humedad: " + humedad;
  document.getElementById("viento").innerText = "Viento: " + viento;
  document.getElementById("sensacion").innerText =
    "Sensación térmica: " + sensacion;

  document.getElementById("detalle-semanal").innerHTML = pronostico;
}

document.querySelectorAll(".place-card__button").forEach((btn) => {
  btn.addEventListener("click", function () {
    let pronostico = "";

    if (this.dataset.city === "Nueva York") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>☁️</p><p>20°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>🌧️</p><p>18°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>☀️</p><p>24°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>☀️</p><p>24°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>☁️</p><p>24°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>☀️</p><p>24°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>🌧️</p><p>24°C</p></div></div>
      `;
    } else if (this.dataset.city === "Londres") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>💨</p><p>22°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>🌤️</p><p>25°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>🌧️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>🌧️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>💨</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>☁️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>🌧️</p><p>19°C</p></div></div>
      `;
    } else if (this.dataset.city === "París") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>☀️</p><p>28°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>☀️</p><p>24°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>☁️</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>💨</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>🌧️</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>🌧️</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>🌧️</p><p>21°C</p></div></div>
      `;
    } else if (this.dataset.city === "Tokio") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>☀️</p><p>32°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>☀️</p><p>30°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>☀️</p><p>26°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>💨</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>🌧️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>🌧️</p><p>20°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>🌧️</p><p>21°C</p></div></div>
      `;
    } else if (this.dataset.city === "Singapur") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>☀️</p><p>28°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>☁️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>☁️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>🌧️</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>☀️</p><p>26°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>☀️</p><p>27°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>💨</p><p>19°C</p></div></div>
      `;
       } else if (this.dataset.city === "Dubái") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>☀️</p><p>30°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>☁️</p><p>18°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>☁️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>🌧️</p><p>17°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>☀️</p><p>26°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>☀️</p><p>27°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>💨</p><p>19°C</p></div></div>
      `;
       } else if (this.dataset.city === "Roma") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>🌧️</p><p>20°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>☁️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>☁️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>🌧️</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>☀️</p><p>26°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>☀️</p><p>27°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>💨</p><p>19°C</p></div></div>
      `;
       } else if (this.dataset.city === "Valdivia") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>💨</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>💨</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>☁️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>🌧️</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>☀️</p><p>24°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>☀️</p><p>22°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>💨</p><p>19°C</p></div></div>
      `;
       } else if (this.dataset.city === "Bangkok") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>☀️</p><p>32°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>☀️</p><p>30°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>☁️</p><p>25°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>🌧️</p><p>20°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>☀️</p><p>26°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>☀️</p><p>27°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>💨</p><p>19°C</p></div></div>
      `;
       } else if (this.dataset.city === "Cali") {
      pronostico = `
        <div class="col"><div class="border p-2 rounded"><p>Lun</p><p>☀️</p><p>28°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mar</p><p>☁️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Mié</p><p>☁️</p><p>19°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Jue</p><p>🌧️</p><p>21°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Vie</p><p>☀️</p><p>26°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Sáb</p><p>☀️</p><p>27°C</p></div></div>
        <div class="col"><div class="border p-2 rounded"><p>Dom</p><p>💨</p><p>19°C</p></div></div>
      `;
    }

    mostrarDetalle(
      this.dataset.city,
      this.dataset.temp,
      this.dataset.humidity,
      this.dataset.wind,
      this.dataset.feels,
      pronostico,
    );

    document.getElementById("detalle").scrollIntoView({
      behavior: "smooth",
    });
  });
});
