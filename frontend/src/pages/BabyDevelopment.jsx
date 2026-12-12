
import { useState } from "react";
import babyDevelopment from "../data/babyDevelopment";

function BabyDevelopment() {
  const [selectedWeek, setSelectedWeek] = useState(12);

  const selectedBaby = babyDevelopment.find(
    (baby) => baby.week === selectedWeek
  );

  return (
    <div className="app">
      <section className="card">
        <h2>Baby Development</h2>
        <p>Explore your baby's development week by week.</p>

        <label htmlFor="weekSelect">Select Pregnancy Week</label>

        <select
          id="weekSelect"
          value={selectedWeek}
          onChange={(event) =>
            setSelectedWeek(Number(event.target.value))
          }
        >
          {babyDevelopment.map((baby) => (
            <option key={baby.week} value={baby.week}>
              Week {baby.week}
            </option>
          ))}
        </select>

      
{selectedBaby && (
  <div className="baby-info">
    <div className="baby-week-heading">
      <span>👶</span>
      <h3>Baby's Development – Week {selectedBaby.week}</h3>
    </div>

    <div className="baby-size-card">
      <p>🌱 Approximate Baby Size</p>
      <h3>{selectedBaby.size}</h3>
      <span>Similar to a {selectedBaby.comparison}</span>
    </div>

    <div className="baby-development-details">
      <h3>💗 Development</h3>
      <p>{selectedBaby.development}</p>

      <h3>⭐ Important Milestone</h3>
      <p>{selectedBaby.milestone}</p>
    </div>
  </div>
)}


        <p className="note">
          Development and size information is approximate and educational.
        </p>
      </section>
    </div>
  );
}

export default BabyDevelopment;
