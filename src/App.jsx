import { useState, useCallback } from "react";
import MahasiswaRow from "./components/MahasiswaRow";
import "./App.css";

function App() {
  const [scores, setScores] = useState(() => {
    const initial = {};
    for (let aspek = 1; aspek <= 4; aspek++) {
      initial[`aspek_penilaian_${aspek}`] = {};
      for (let mhs = 1; mhs <= 10; mhs++) {
        initial[`aspek_penilaian_${aspek}`][`mahasiswa_${mhs}`] = 1;
      }
    }
    return initial;
  });

  const handleScoreChange = useCallback((mahasiswaId, aspekId, value) => {
    setScores((prev) => ({
      ...prev,
      [`aspek_penilaian_${aspekId}`]: {
        ...prev[`aspek_penilaian_${aspekId}`],
        [`mahasiswa_${mahasiswaId}`]: value,
      },
    }));
  }, []);

  const handleSimpan = useCallback(() => {
    const jsonOutput = JSON.stringify(scores, null, 2);

    console.clear();
    console.log("========================================");
    console.log("OUTPUT JSON - WEB PENILAIAN MAHASISWA");
    console.log("========================================");
    console.log(jsonOutput);
    console.log("========================================");

    alert(
      "Data berhasil disimpan!\n\nOutput JSON telah di-log ke browser console Anda.\nSilahkan buka console untuk melihat hasil lengkap.",
    );
  }, [scores]);

  return (
    <div className="app-container">
      <div className="app-card">
        <div className="app-header">
          <h1 className="app-title">
            Web Penilaian Mahasiswa
            <br />
            Minimal Re-render Optimization
          </h1>
          <p className="app-subtitle">
            Muhammad Fadlan Hafiz - Talentlytica Test
          </p>
        </div>

        <div className="table-header">
          <div className="header-spacer"></div>
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="header-cell">
              <div>Aspek</div>
              <div>penilaian {num}</div>
            </div>
          ))}
        </div>

        <div className="table-body">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((id) => (
            <MahasiswaRow
              key={id}
              mahasiswaId={id}
              scores={scores}
              onScoreChange={handleScoreChange}
            />
          ))}
        </div>

        <div className="app-footer">
          <button onClick={handleSimpan} className="simpan-button">
            Simpan
          </button>
        </div>

        <div className="debug-section">
          <details>
            <summary className="debug-summary">
              Preview JSON Output (click to expand)
            </summary>
            <div className="debug-content">
              <pre className="debug-pre">{JSON.stringify(scores, null, 2)}</pre>
            </div>
          </details>
        </div>

        <div className="kandidat-info">
          Muhammad Fadlan Hafiz - Technical Test Talentlytica
        </div>
      </div>
    </div>
  );
}

export default App;
