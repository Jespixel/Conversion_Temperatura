function convertir() {
    let entrada = document.getElementById("tempC").value;
    let celsius = Number(entrada);

    if (isNaN(celsius)) {
        alert("Error: Ingresa un número válido.");
        document.getElementById("resultado").innerText = "Dato inválido, intenta de nuevo.";
        return;
    }

    let fahrenheit = (celsius * 9/5) + 32;
    let kelvin = celsius + 273.15;

    console.log("Grados Fahrenheit:", fahrenheit);
    console.log("Grados Kelvin:", kelvin);

    document.getElementById("resultado").innerHTML =
        `Grados Fahrenheit: ${fahrenheit}<br>Grados Kelvin: ${kelvin}`;
}
