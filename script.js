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

  porcentaje(a) {
    return a / 100;
  }

  cambiarSigno(a) {
    return -a;
  }

  formatearResultado(valor) {
    return Number.isInteger(valor) ? String(valor) : String(valor);
  }
}

class CalculadoraController {
  constructor(calculadora) {
    this.calculadora = calculadora;
    this.state = {
      display: "0",
      expression: "",
      history: [],
      currentNumber: "0",
      previousNumber: null,
      currentOperator: null,
      restartDisplay: false
    };
  }

  handleAction(action, value = "") {
    switch (action) {
      case "digit":
        this.actualizarNumero(value);
        break;
      case "decimal":
        this.agregarPunto();
        break;
      case "operator":
        this.seleccionarOperador(value);
        break;
      case "equals":
        this.calcularResultado();
        break;
      case "clear":
        this.limpiarTodo();
        break;
      case "percent":
        this.aplicarPorcentaje();
        break;
      case "toggle-sign":
        this.cambiarSigno();
        break;
      default:
        break;
    }

    return this.state;
  }

  actualizarNumero(digito) {
    this.state.currentNumber =
      this.state.currentNumber === "0" || this.state.restartDisplay || this.state.display === "Error"
        ? digito
        : this.state.currentNumber + digito;

    this.state.display = this.state.currentNumber;
    this.state.restartDisplay = false;
  }

  agregarPunto() {
    if (this.state.display === "Error" || this.state.restartDisplay) {
      this.state.currentNumber = "0.";
    } else if (!this.state.currentNumber.includes(".")) {
      this.state.currentNumber = `${this.state.currentNumber}.`;
    }

    this.state.display = this.state.currentNumber;
    this.state.restartDisplay = false;
  }

  seleccionarOperador(operator) {
    if (this.state.display === "Error") {
      this.state.display = "0";
      this.state.currentNumber = "0";
      this.state.expression = "";
    }

    const currentValue = Number(this.state.currentNumber) || 0;

    if (this.state.previousNumber !== null && this.state.currentOperator && !this.state.restartDisplay) {
      try {
        const result = this.ejecutarOperacion(this.state.previousNumber, currentValue, this.state.currentOperator);
        this.state.display = result;
        this.state.currentNumber = result;
        this.state.previousNumber = Number(result);
        this.state.expression = `${result} ${operator}`;
      } catch {
        this.marcarError();
        return;
      }
    } else {
      this.state.previousNumber = currentValue;
      this.state.expression = `${this.calculadora.formatearResultado(currentValue)} ${this.simboloVisible(operator)}`;
    }

    this.state.currentOperator = operator;
    this.state.restartDisplay = true;
  }

  calcularResultado() {
    if (this.state.previousNumber === null || !this.state.currentOperator) {
      return;
    }

    const currentValue = Number(this.state.currentNumber);
    if (Number.isNaN(currentValue)) {
      return;
    }

    try {
      const result = this.ejecutarOperacion(
        this.state.previousNumber,
        currentValue,
        this.state.currentOperator
      );

      const operationText =
        `${this.calculadora.formatearResultado(this.state.previousNumber)} ` +
        `${this.simboloVisible(this.state.currentOperator)} ` +
        `${this.calculadora.formatearResultado(currentValue)} = ${result}`;

      this.state.display = result;
      this.state.currentNumber = result;
      this.state.previousNumber = null;
      this.state.currentOperator = null;
      this.state.expression = "";
      this.state.restartDisplay = true;
      this.state.history = [...this.state.history, operationText].slice(-5);
    } catch {
      this.marcarError();
    }
  }

  limpiarTodo() {
    this.state = {
      display: "0",
      expression: "",
      history: [],
      currentNumber: "0",
      previousNumber: null,
      currentOperator: null,
      restartDisplay: false
    };
  }

  aplicarPorcentaje() {
    const currentValue = Number(this.state.currentNumber);
    if (Number.isNaN(currentValue)) {
      return;
    }

    const result = this.calculadora.porcentaje(currentValue);
    const text = this.calculadora.formatearResultado(result);
    this.state.currentNumber = text;
    this.state.display = text;
  }

  cambiarSigno() {
    const currentValue = Number(this.state.currentNumber);
    if (Number.isNaN(currentValue)) {
      return;
    }

    const result = this.calculadora.cambiarSigno(currentValue);
    const text = this.calculadora.formatearResultado(result);
    this.state.currentNumber = text;
    this.state.display = text;
  }

  ejecutarOperacion(a, b, operator) {
    const result = (() => {
      switch (operator) {
        case "+":
          return this.calculadora.suma(a, b);
        case "-":
          return this.calculadora.resta(a, b);
        case "x":
          return this.calculadora.multiplicacion(a, b);
        case "/":
          return this.calculadora.division(a, b);
        default:
          return b;
      }
    })();

    return this.calculadora.formatearResultado(result);
  }

  simboloVisible(operator) {
    switch (operator) {
      case "/":
        return "÷";
      case "x":
        return "×";
      case "-":
        return "−";
      default:
        return operator;
    }
  }

  marcarError() {
    this.state.display = "Error";
    this.state.currentNumber = "0";
    this.state.previousNumber = null;
    this.state.currentOperator = null;
    this.state.expression = "";
    this.state.restartDisplay = true;
  }
}

const historyElement = document.getElementById("history");
const expressionElement = document.getElementById("expression");
const resultElement = document.getElementById("result");
const keys = document.querySelectorAll(".key");

const controller = new CalculadoraController(new Calculadora());

function render() {
  const { display, expression, history } = controller.state;

  resultElement.textContent = display;
  expressionElement.textContent = expression;
  historyElement.innerHTML = history
    .slice(-3)
    .map((item) => `<div class="history-item">${item}</div>`)
    .join("");
}

keys.forEach((key) => {
  key.addEventListener("click", () => {
    controller.handleAction(key.dataset.action, key.dataset.value);
    render();
  });
});

render();
