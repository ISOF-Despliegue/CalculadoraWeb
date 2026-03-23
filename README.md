# CalculadoraWeb

Tutorial completo para construir una calculadora web estilo iOS con HTML, CSS y JavaScript puros.

La idea de este documento es que puedas usarlo como guia de clase, igual que el tutorial del proyecto Android. No solo explica que archivos existen, sino tambien por que se hicieron asi, que responsabilidad tiene cada parte y como se conectan entre si.

## 1. Objetivo del proyecto

Construir una calculadora web que:

- tenga una interfaz inspirada en la calculadora de iPhone,
- muestre un historial pequeno arriba del resultado,
- implemente operaciones basicas y funciones extra,
- separe estructura, diseno y logica,
- y sea lo bastante clara como para explicarla en clase.

## 2. Que resultado se busca

La aplicacion final debe verse y comportarse asi:

- fondo negro,
- display grande alineado a la derecha,
- historial de operaciones encima del resultado,
- botones redondos con colores por categoria,
- boton `0` mas ancho que los demas,
- operaciones `+`, `−`, `×`, `÷`,
- controles `AC`, `%`, `+/-`, `.`, `=`.

## 3. Estructura del proyecto

```text
CalculadoraWeb/
├── index.html
├── styles.css
├── script.js
└── README.md
```

### Responsabilidad de cada archivo

- `index.html`: define la estructura visual de la app.
- `styles.css`: define apariencia, colores, espaciado y layout.
- `script.js`: contiene la logica de la calculadora y el manejo del DOM.
- `README.md`: explica como construir y entender todo el proyecto.

## 4. Arquitectura general

Aunque este proyecto es pequeno, conviene explicarlo en capas:

1. **HTML**: crea la estructura.
2. **CSS**: convierte esa estructura en una interfaz atractiva.
3. **JavaScript**: hace que la calculadora funcione.

Y dentro de JavaScript hay dos niveles:

- una clase `Calculadora` para las operaciones matematicas,
- un controlador de estado para conectar la logica con la interfaz.

Esta separacion es importante porque evita mezclar responsabilidades.

## 5. Paso 1: crear la estructura HTML

El archivo [index.html](C:/Users/Man_S/Documents/Github/CalculadoraWeb/index.html) organiza la app en dos bloques:

- el display,
- el teclado.

### Estructura principal

```html
<main class="app-shell">
  <section class="calculator" aria-label="Calculadora estilo iOS">
    <header class="display">
      <div class="history" id="history"></div>
      <div class="expression" id="expression"></div>
      <div class="result" id="result">0</div>
    </header>

    <section class="keypad" aria-label="Teclado de calculadora">
      <!-- botones -->
    </section>
  </section>
</main>
```

### Por que esta estructura es buena

- `main` le da sentido semantico al contenido principal.
- `calculator` encapsula el componente completo.
- `display` concentra solo la salida visual.
- `keypad` contiene solo la entrada del usuario.

Esa separacion hace que el proyecto sea facil de leer y explicar.

## 6. Paso 2: crear el display

El display tiene tres partes:

- `history`: muestra operaciones resueltas anteriores.
- `expression`: muestra la operacion que se esta armando.
- `result`: muestra el numero principal.

Esto permite construir una jerarquia visual clara:

1. contexto anterior,
2. operacion actual,
3. resultado protagonista.

### Ejemplo

Si el usuario hace `4 × 5 =`, la interfaz puede mostrar:

- historial: `4 × 5 = 20`
- expresion: vacia
- resultado: `20`

## 7. Paso 3: crear los botones

Cada tecla se define con un `button` y atributos `data-*`.

Ejemplo:

```html
<button class="key key-number" data-action="digit" data-value="7">7</button>
<button class="key key-operator" data-action="operator" data-value="+">+</button>
<button class="key key-operator" data-action="equals">=</button>
```

### Que significa cada parte

- `class="key"`: estilo base compartido.
- `key-number`, `key-control`, `key-operator`: categoria visual.
- `data-action`: indica que accion debe ejecutar JavaScript.
- `data-value`: guarda el valor asociado cuando hace falta.

### Por que usar `data-action`

Porque el comportamiento queda desacoplado del texto visible.

Eso significa que si mañana cambias `×` por `*`, o `÷` por `/`, la logica no depende del contenido del boton sino de sus atributos.

## 8. Paso 4: definir la paleta y el estilo base en CSS

En [styles.css](C:/Users/Man_S/Documents/Github/CalculadoraWeb/styles.css) primero se definen variables:

```css
:root {
  --bg: #000000;
  --number: #333333;
  --control: #a5a5a5;
  --operator: #ff9f0a;
  --text: #ffffff;
  --muted: #7c7c7c;
}
```

### Por que usar variables CSS

- centralizan decisiones de diseño,
- facilitan cambios futuros,
- hacen el archivo mas mantenible,
- y permiten explicar la paleta visual con claridad.

## 9. Paso 5: construir el contenedor de la calculadora

El contenedor principal busca que la app no parezca una pagina cualquiera, sino una pieza compacta.

Ejemplo:

```css
.calculator {
  background: linear-gradient(180deg, #040404 0%, #000000 100%);
  border-radius: 36px;
  padding: 24px 16px 18px;
  min-height: 760px;
}
```

### Que logra esto visualmente

- el degradado evita un negro plano sin vida,
- el borde redondeado la hace parecer un dispositivo o componente real,
- la altura minima ayuda a estabilizar el layout.

## 10. Paso 6: diseñar el display con jerarquia

El display se alinea a la derecha porque en una calculadora el foco siempre esta en el resultado.

Ejemplo:

```css
.display {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
```

### Jerarquia de textos

- historial: pequeño y tenue,
- expresion: intermedia,
- resultado: grande y dominante.

### Por que importa

Si todos los textos se ven iguales, el usuario no entiende que es contexto y que es resultado actual.

## 11. Paso 7: diseñar el teclado con CSS Grid

El teclado usa una grilla de 4 columnas:

```css
.keypad {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}
```

### Por que Grid y no Flexbox

Porque la calculadora tiene una estructura de filas y columnas muy marcada. Grid resuelve mejor ese problema y hace mas simple el posicionamiento del boton `0`.

## 12. Paso 8: diseñar los botones

Todos los botones comparten una clase base:

```css
.key {
  border: 0;
  border-radius: 999px;
  min-height: 82px;
  font-size: 1.75rem;
}
```

Luego se especializan por categoria:

- `.key-number`
- `.key-control`
- `.key-operator`

### Roles visuales

- numeros: gris oscuro,
- controles: gris claro,
- operadores: naranja.

### Por que hacerlo asi

Porque el usuario debe identificar de inmediato que botones ingresan datos y cuales ejecutan acciones.

## 13. Paso 9: hacer el boton 0 mas ancho

La ultima fila no es igual a las demas. El `0` ocupa dos columnas:

```css
.key-zero {
  grid-column: span 2;
  text-align: left;
  padding-left: 34px;
}
```

### Por que esta decision es importante

No es solo decoracion. El boton `0` ancho forma parte del lenguaje visual de esta calculadora y le da equilibrio a la ultima fila.

## 14. Paso 10: crear la clase `Calculadora` en JavaScript

En [script.js](C:/Users/Man_S/Documents/Github/CalculadoraWeb/script.js) la clase `Calculadora` encapsula operaciones matematicas.

Ejemplo:

```js
class Calculadora {
  suma(a, b) {
    return a + b;
  }

  resta(a, b) {
    return a - b;
  }

  multiplicacion(a, b) {
    return a * b;
  }

  division(a, b) {
    if (b === 0) {
      throw new Error("No se puede dividir entre cero");
    }
    return a / b;
  }
}
```

### Por que separar esta clase

- facilita reutilizacion,
- facilita pruebas,
- facilita explicacion en clase,
- evita que la logica quede enterrada entre eventos del DOM.

## 15. Paso 11: crear el controlador de estado

La clase `CalculadoraController` es la que de verdad conecta UI y logica.

Mantiene este estado:

- `display`
- `expression`
- `history`
- `currentNumber`
- `previousNumber`
- `currentOperator`
- `restartDisplay`

### Por que hace falta un controlador

Porque una calculadora no solo suma. Tambien necesita recordar:

- que numero se estaba escribiendo,
- si ya se eligio un operador,
- si el siguiente digito debe reemplazar el display,
- y que operaciones ya se completaron.

## 16. Paso 12: procesar acciones del usuario

El metodo `handleAction(action, value)` recibe los eventos y los distribuye.

Acciones soportadas:

- `digit`
- `decimal`
- `operator`
- `equals`
- `clear`
- `percent`
- `toggle-sign`

### Ejemplo de flujo

Si se presiona `7`:

- la accion es `digit`,
- el valor es `7`,
- el controlador llama a `actualizarNumero("7")`,
- el estado cambia,
- luego se vuelve a dibujar el DOM.

## 17. Paso 13: actualizar numeros y decimales

Cuando el usuario toca un digito:

- si el display esta en `0`, se reemplaza,
- si venimos de un resultado, se reinicia,
- si no, se concatena.

Cuando toca `.`:

- solo se agrega si el numero actual no tiene otro punto.

### Por que esto importa

Sin estas reglas:

- podrias terminar con valores como `0007`,
- o con numeros invalidos como `12.3.4`.

## 18. Paso 14: seleccionar operadores

Cuando el usuario toca `+`, `−`, `×` o `÷`, el controlador:

1. guarda el numero actual como primer operando,
2. guarda el operador seleccionado,
3. prepara el display para el siguiente numero.

Si ya habia una operacion pendiente y el usuario sigue encadenando, primero resuelve la anterior y luego actualiza el operador.

## 19. Paso 15: resolver el resultado

Cuando el usuario toca `=`:

1. se toma `previousNumber`,
2. se toma `currentNumber`,
3. se revisa `currentOperator`,
4. se llama a la clase `Calculadora`,
5. se formatea el resultado,
6. se agrega una linea al historial,
7. se limpia la operacion actual.

Ejemplo:

```js
const operationText =
  `${this.calculadora.formatearResultado(this.state.previousNumber)} ` +
  `${this.simboloVisible(this.state.currentOperator)} ` +
  `${this.calculadora.formatearResultado(currentValue)} = ${result}`;
```

## 20. Paso 16: manejar historial

El historial se guarda como arreglo de cadenas:

```js
this.state.history = [...this.state.history, operationText].slice(-5);
```

### Por que limitarlo

- evita que el display se llene demasiado,
- mantiene contexto reciente,
- simplifica el render.

Y al mostrarlo solo se toman los ultimos 3 elementos.

## 21. Paso 17: renderizar la interfaz

La funcion `render()` se encarga de pasar el estado actual al DOM.

```js
function render() {
  const { display, expression, history } = controller.state;

  resultElement.textContent = display;
  expressionElement.textContent = expression;
  historyElement.innerHTML = history
    .slice(-3)
    .map((item) => `<div class="history-item">${item}</div>`)
    .join("");
}
```

### Por que esta solucion funciona bien

Este proyecto es lo bastante pequeño como para no necesitar React, Vue o un framework. Un render manual es suficiente, claro y didactico.

## 22. Paso 18: conectar eventos del DOM

Todos los botones se seleccionan asi:

```js
const keys = document.querySelectorAll(".key");
```

Y luego:

```js
keys.forEach((key) => {
  key.addEventListener("click", () => {
    controller.handleAction(key.dataset.action, key.dataset.value);
    render();
  });
});
```

### Que se explica aqui

- seleccion de nodos,
- eventos,
- lectura de atributos `data-*`,
- actualizacion de interfaz despues de cambiar estado.

## 23. Paso 19: manejar errores

El error principal del proyecto es division entre cero.

La clase `Calculadora` lanza una excepcion:

```js
throw new Error("No se puede dividir entre cero");
```

Luego el controlador la captura y muestra `Error`.

### Esto sirve para enseñar

- validacion de reglas de negocio,
- separacion entre capa de logica y capa visual,
- manejo de errores en JavaScript.

## 24. Paso 20: pruebas manuales recomendadas

### Prueba 1: suma basica

1. Presiona `2`
2. Presiona `+`
3. Presiona `3`
4. Presiona `=`
5. El resultado debe ser `5`

### Prueba 2: division entre cero

1. Presiona `8`
2. Presiona `÷`
3. Presiona `0`
4. Presiona `=`
5. Debe mostrarse `Error`

### Prueba 3: historial

1. Presiona `4`
2. Presiona `×`
3. Presiona `5`
4. Presiona `=`
5. Debe aparecer `4 × 5 = 20` arriba del display

### Prueba 4: porcentaje

1. Presiona `2`
2. Presiona `5`
3. Presiona `%`
4. Debe mostrarse `0.25`

### Prueba 5: cambio de signo

1. Presiona `8`
2. Presiona `+/-`
3. Debe mostrarse `-8`

## 25. Decisiones de diseño

### Fondo negro

Se eligio para dar contraste alto y acercarse al estilo de la referencia.

### Operadores naranjas

Sirven como color acento y ayudan a identificar acciones matematicas.

### Controles gris claro

Separan visualmente acciones de control como `AC`, `%` y `+/-`.

### Historial arriba

Da contexto sobre lo ultimo que se calculo y enriquece la interfaz.

### Espaciado generoso

Los botones no deben sentirse apretados. El espacio entre ellos ayuda a que la app se vea mas limpia y mas facil de usar.

## 26. Errores comunes al construir esta app

### Error 1: meter toda la logica en los eventos de click

La app funciona, pero el codigo se vuelve dificil de leer y de mantener.

### Error 2: no separar operaciones y controlador

Si la misma clase hace matematicas y DOM, el proyecto pierde claridad.

### Error 3: no controlar el punto decimal

Puede producir entradas invalidas.

### Error 4: no manejar division entre cero

La app puede romperse o mostrar resultados incorrectos.

### Error 5: no limitar historial

La interfaz puede saturarse visualmente.

## 27. Mejoras futuras

Puedes extender este proyecto con:

- soporte para teclado fisico,
- pruebas automatizadas con Playwright o Cypress,
- tema claro,
- animaciones de entrada del historial,
- conversion a PWA,
- empaquetado en una arquitectura modular con carpetas `js/`, `css/` y `assets/`.

## 28. Orden recomendado para explicarlo en clase

1. Mostrar la app funcionando.
2. Enseñar `index.html`.
3. Enseñar `styles.css`.
4. Enseñar la clase `Calculadora`.
5. Enseñar `CalculadoraController`.
6. Enseñar `render()`.
7. Ejecutar pruebas manuales.
8. Hablar de errores comunes y mejoras.

## 29. Cierre

Este proyecto demuestra que con HTML, CSS y JavaScript puros se puede construir una interfaz cuidada y una logica clara sin depender de frameworks. La clave no esta solo en que funcione, sino en organizar bien responsabilidades:

- HTML estructura,
- CSS diseña,
- JavaScript controla,
- y la clase `Calculadora` resuelve las operaciones.
