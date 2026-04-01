import { useState, useRef } from "react";
import { Upload, FileText, CheckCircle, X } from "lucide-react";
import { parseCSV } from "../../utils/dataUtils";

export default function DataUpload({ onDataLoaded, onUseMock }) {
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  const fileRef = useRef();

  const processFile = (f) => {
    setFile(f);
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target.result;
        let data;
        if (f.name.endsWith(".json")) {
          data = JSON.parse(text);
        } else {
          data = parseCSV(text);
        }
        onDataLoaded(data, f.name);
      } catch (err) {
        setError("Error procesando el archivo. Verifica el formato.");
      }
    };
    reader.readAsText(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) processFile(f);
  };

  return (
    <div className="upload-overlay">
      <div className="upload-modal">
        <div className="upload-modal-header">
          <div className="melonn-logo-upload">
            <div className="logo-icon-sm" />
            <span>Melonn Ops Insight</span>
          </div>
        </div>

        <h1 className="upload-title">AI Logistics Intelligence Engine</h1>
        <p className="upload-subtitle">
          Transforma datos operativos de QuickSight en visualizaciones claras e insights comerciales automáticos.
        </p>

        <div
          className={`dropzone ${dragging ? "dropzone--active" : ""} ${file ? "dropzone--success" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current.click()}
        >
          <input ref={fileRef} type="file" accept=".csv,.json" hidden onChange={(e) => e.target.files[0] && processFile(e.target.files[0])} />
          {file ? (
            <>
              <CheckCircle size={40} style={{ color: "#4929A1" }} />
              <div className="dropzone-filename">{file.name}</div>
              <div className="dropzone-hint">Archivo cargado correctamente</div>
            </>
          ) : (
            <>
              <Upload size={40} style={{ color: "#4929A1", opacity: 0.7 }} />
              <div className="dropzone-title">Arrastra tu archivo aquí</div>
              <div className="dropzone-hint">CSV o JSON exportado desde QuickSight</div>
              <div className="dropzone-formats">
                <span><FileText size={12} /> .CSV</span>
                <span><FileText size={12} /> .JSON</span>
              </div>
            </>
          )}
        </div>

        {error && <div className="upload-error"><X size={14} /> {error}</div>}

        <div className="upload-divider"><span>o</span></div>

        <button className="btn-demo" onClick={onUseMock}>
          Explorar con datos de demostración →
        </button>

        <p className="upload-note">
          Los datos se procesan localmente en tu navegador. Ningún dato es enviado a servidores externos.
        </p>
      </div>
    </div>
  );
}
