const prompt = require('prompt-sync')();

const nombrePais = prompt('Ingrese el nombre de un país: ');

async function buscarPais(pais) {
  try {
    const res = await fetch(`https://restcountries.com/v3.1/name/argentina`);

    if (!res.ok) {
      throw new Error(' No se pudo obtener información del país.');
    }

    const datos = await res.json();

    if (!Array.isArray(datos) || datos.length === 0) {
      throw new Error(' País no encontrado.');
    }

    const info = datos[0];

    console.log('\n Información del país:');
    console.log(`- Nombre: ${info.name.common}`);
    console.log(`- Capital: ${info.capital?.[0] || 'No disponible'}`);
    console.log(`- Región: ${info.region}`);
  } catch (error) {
    console.error(`\n Error: ${error.message}`);
  }
}

buscarPais(nombrePais);
