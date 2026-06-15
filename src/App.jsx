import { useState } from "react";

const App = () => {

  /* Variables a utilizar */
  const [nombre, setNombre] = useState("");
  const [monto, setMonto] = useState("");
  const [tasa, setTasa] = useState("");
  const [plazo, setPlazo] = useState("");
  const [cuota, setCuota] = useState(null);
  const [estado, setEstado] = useState("");

  const calcular = (e) => {
    e.preventDefault();
    const montoNum = parseFloat(monto);
    const tasaNum = parseFloat(tasa);
    const plazoNum = Number(plazo);
    const resultado = (montoNum + (montoNum * tasaNum / 100)) / plazoNum;
    setCuota(resultado.toFixed(2));
    if (resultado < 100000) setEstado("Cuota Cómoda");
    else if (resultado <= 250000) setEstado("Cuota Moderada");
    else setEstado("Cuota Alta");
  }

  const limpiar = () => {
    setNombre("");
    setMonto("");
    setTasa("");
    setPlazo("");
    setCuota(null);
    setEstado("");
  }

  const obtenerColor = () => {
    if (estado === "Cuota Cómoda") return "secondary";
    if (estado === "Cuota Moderada") return "warning";
    if (estado === "Cuota Alta") return "danger";
    return "secondary";
  }

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="mb-0">Calculadora de Préstamos</h3>
            </div>

            <div className="card-body">
              <form onSubmit={calcular}>
                {/* Input Nombre */}
                <div className="mb-3">
                  <label className="form-label">Nombre:</label>
                  <input
                    className="form-control"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />
                </div>
                {/* Input Monto */}
                <div className="mb-3">
                  <label className="form-label">Monto ($):</label>
                  <input
                    className="form-control"
                    type="number"
                    step="0.01"
                    value={monto}
                    onChange={(e) => setMonto(e.target.value)}
                  />
                </div>
                {/* Input Tasa */}
                <div className="mb-3">
                  <label className="form-label">Tasa de Interés (%):</label>
                  <input
                    className="form-control"
                    type="number"
                    step="0.1"
                    value={tasa}
                    onChange={(e) => setTasa(e.target.value)}
                  />
                </div>
                {/* Input Plazo */}
                <div className="mb-3">
                  <label className="form-label">Plazo (meses):</label>
                  <input
                    className="form-control"
                    type="number"
                    value={plazo}
                    onChange={(e) => setPlazo(e.target.value)}
                  />
                </div>
                {/* Botones */}
                <div className="d-flex gap-2">
                  <button type="submit" className="btn btn-primary">
                    Calcular
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={limpiar}>
                    Limpiar
                  </button>
                </div>
              </form>

              {cuota && (
                <div className={`alert alert-${obtenerColor()} my-4`}>
                  <h5>Resultado</h5>
                  <p>
                    <strong>Solicitante:</strong> {nombre}
                  </p>
                  <p>
                    <strong>Cuota mensual:</strong> ${cuota}
                  </p>
                  <p>
                    <strong>Plazo:</strong> {plazo} meses
                  </p>
                  <p>
                    <strong>Nivel de cuota:</strong> {estado}
                  </p>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );

}

export default App
