import { memo } from "react";
import AspekDropdown from "./AspekDropdown";
import "./MahasiswaRow.css";

const MahasiswaRow = memo(
  ({ mahasiswaId, scores, onScoreChange }) => {
    return (
      <div className="mahasiswa-row">
        <div className="mahasiswa-info">
          <div className="mahasiswa-avatar">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path
                fillRule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <span className="mahasiswa-name">Mahasiswa {mahasiswaId}</span>
        </div>

        <div className="aspek-container">
          {[1, 2, 3, 4].map((aspekId) => (
            <AspekDropdown
              key={aspekId}
              value={
                scores[`aspek_penilaian_${aspekId}`]?.[
                  `mahasiswa_${mahasiswaId}`
                ] || 1
              }
              onChange={onScoreChange}
              aspekId={aspekId}
              mahasiswaId={mahasiswaId}
            />
          ))}
        </div>
      </div>
    );
  },
  (prevProps, nextProps) => {
    for (let i = 1; i <= 4; i++) {
      const aspekKey = `aspek_penilaian_${i}`;
      const mahasiswaKey = `mahasiswa_${prevProps.mahasiswaId}`;

      if (
        prevProps.scores[aspekKey]?.[mahasiswaKey] !==
        nextProps.scores[aspekKey]?.[mahasiswaKey]
      ) {
        return false;
      }
    }
    return true;
  },
);

MahasiswaRow.displayName = "MahasiswaRow";

export default MahasiswaRow;
