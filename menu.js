const readline = require("readline");
const cultivos = require("./cultivos.json")
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function pregunta(texto) {
    return new Promise(resolve => rl.question(texto, resolve));
}

let tiempoGeneral = 0;
setInterval(function () { tiempoGeneral++ }, 250);

class Planta {
    constructor(id, nombre, tiempo_regado, tiempo_recoleccion) {
        this.id = `${nombre}_${id}`;
        this.nombre = nombre;
        this.tiempo_regado = tiempo_regado;
        this.tiempo_recoleccion = tiempo_recoleccion;
    };

    get getId() {
        return this.id;
    }
    get getNombre() {
        return this.nombre;
    };
    get getRegado() {
        return this.tiempo_regado;
    };
    get getRecoleccion() {
        return this.tiempo_recoleccion;
    };

    set setId(id) {
        this.id = this.nombre + "_" + id;
    }
    set setNombre(nombre) {
        this.nombre = nombre;
    };
    set setRegado(tiempo) {
        this.tiempo_regado = tiempo;
    };
    set setRecoleccion(tiempo) {
        this.tiempo_recoleccion = tiempo;
    }

}

let arrayPlantas = [];
for (let i = 0; i < cultivos.length; i++) {
    arrayPlantas.push(new Planta(i, cultivos[i].nombre, cultivos[i].tiempo_regado, cultivos[i].tiempo_recoleccion));
};

class Huerto {
    constructor(id, propietario) {
        this.id = `${propietario}_${id}`;
        this.propietario = propietario;
        this.plantas = [];
        this.cesta = [];
    }

    plantarCultivo(nombre) {
        const cultivoBase = arrayPlantas.find(x => x.nombre === nombre);
        if (!cultivoBase) {
            console.log("Planta inexistente\n");
            return;
        }

        const count = this.plantas.filter(p => p.nombre === nombre).length + 1;
        this.plantas.push(new Planta(count, cultivoBase.nombre, cultivoBase.tiempo_regado + tiempoGeneral, cultivoBase.tiempo_recoleccion + tiempoGeneral));
        console.log("Plantación exitosa\n")
    }

    mostrarCultivos() {
        if (this.plantas.length > 0) {
            for (let cadaCultivo of this.plantas) {
                console.log(`Cultivo: ${cadaCultivo.nombre}
ID: ${cadaCultivo.id}
Tiempo para regado: ${Math.max(cadaCultivo.tiempo_regado - tiempoGeneral, 0)}
Tiempo para recolección: ${Math.max(cadaCultivo.tiempo_recoleccion - tiempoGeneral, 0)}
`)
            }
        } else {
            console.log("Huerto vacío\n")
        }
    }

    regarCultivo(id) {
        const cultivoIndex = this.plantas.findIndex(x => x.id === id);
        if (cultivoIndex === -1) {
            console.log("Planta inexistente\n");
            return;
        }

        const cultivoHuerto = this.plantas[cultivoIndex];
        const cultivoBase = arrayPlantas.find(x => x.nombre === cultivoHuerto.nombre);
        if (!cultivoBase) {
            console.log("No se encontró la planta base\n");
            return;
        }

        cultivoHuerto.tiempo_regado += cultivoBase.tiempo_regado + tiempoGeneral;
    }
}
let arrayHuertos = [];
let huerto1 = new Huerto(1, "jose");
arrayHuertos.push(huerto1);

async function menu() {
    let huertoId = await pregunta("ID del huerto a utilizar\n")
    let huertoProp = await pregunta("Propietario del huerto\n")
    let huerto = arrayHuertos.find(h => h.propietario === huertoProp && String(h.id).split("_").pop() === huertoId);
    if (!huerto) {
        console.log("Huerto inválido\n");
        await menu();
        return;
    }
    console.log("Huerto correctamente escogido\n");
    while (true) {
        console.log("1. Plantar cultivo");
        console.log("2. Regar cultivo");
        console.log("3. Recolectar cultivo");
        console.log("4. Listar cultivos");
        console.log("5. Eliminar cultivo");
        console.log("6. Consultar cultivos recolectados");
        console.log("7. Salir");
        let opcion = await pregunta("Elige una opción:\n")

        switch (parseInt(opcion)) {
            case 1:
                let planta1 = await pregunta("Que planta pretendes plantar?\n");
                huerto.plantarCultivo(planta1);
                break;
            case 2:
                let planta2 = await pregunta("Que planta pretendes regar?\n");
                huerto.regarCultivo(planta2)
                break;
            case 3:


            case 4:
                console.log(`Huerto: ${huerto.id}
Propietario: ${huerto.propietario}
`);
                huerto.mostrarCultivos();
                break;
            case 5:

            case 6:

            case 7:
                rl.close();
                process.exit(0);
        }
    }
}

menu();