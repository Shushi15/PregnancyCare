
import { useEffect, useState } from "react";
import { getPregnancy, savePregnancy } from "../services/api";

function PregnancyTracker() {
  const [lmpDate, setLmpDate] = useState("");
  const [pregnancy, setPregnancy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getPregnancy()
      .then((data) => {
        if (data) {
          setPregnancy(data);
          setLmpDate(data.lmpDate.slice(0, 10));
        }
      })
      .catch((error) => setMessage(error.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      const data = await savePregnancy(lmpDate);
      setPregnancy(data);
      setMessage("Pregnancy information saved successfully!");
    } catch (error) {
      setMessage(error.message);
    }
  }

  function getDetails(dateString) {
    const [year, month, day] = dateString.split("-").map(Number);
    const start = Date.UTC(year, month - 1, day);

    const today = new Date();
    const todayUTC = Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate()
    );

    const elapsedDays = Math.floor(
      (todayUTC - start) / 86400000
    );

    if (elapsedDays < 0 || elapsedDays > 300) return null;

    const weeks = Math.floor(elapsedDays / 7);
    const days = elapsedDays % 7;

    const dueDate = new Date(start + 280 * 86400000);

    const formattedDueDate = new Date(
      dueDate.getUTCFullYear(),
      dueDate.getUTCMonth(),
      dueDate.getUTCDate()
    ).toLocaleDateString("en-IN");

    let trimester = "First Trimester";

    if (weeks >= 13 && weeks <= 27) {
      trimester = "Second Trimester";
    } else if (weeks >= 28) {
      trimester = "Third Trimester";
    }

    return {
      weeks,
      days,
      trimester,
      dueDate: formattedDueDate
    };
  }

  if (loading) {
    return <p className="loading">Loading PregnancyCare...</p>;
  }

  const details = pregnancy ? getDetails(lmpDate) : null;

  return (
    <div className="app">
      <section className="card">
        <h2>Pregnancy Tracker</h2>
        <p>Enter the first day of your last menstrual period.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="lmpDate">
            Last Menstrual Period (LMP)
          </label>

          <input
            id="lmpDate"
            type="date"
            value={lmpDate}
            max={new Date().toISOString().slice(0, 10)}
            onChange={(event) => setLmpDate(event.target.value)}
            required
          />

          <button type="submit">Save and Calculate</button>
        </form>

        {message && <p className="message">{message}</p>}
      </section>

      
{details && (
  <section className="card results pregnancy-results">
    <h2>Your Pregnancy Progress 💗</h2>

    <div className="pregnancy-week-box">
      <h3>{details.weeks}</h3>
      <p>Weeks Pregnant</p>
      <span>{details.days} Days</span>
    </div>

    <div className="pregnancy-details-grid">
      <div className="pregnancy-detail">
        <span>🌸</span>
        <h4>Trimester</h4>
        <p>{details.trimester}</p>
      </div>

      <div className="pregnancy-detail">
        <span>📅</span>
        <h4>Estimated Due Date</h4>
        <p>{details.dueDate}</p>
      </div>
    </div>

    <p className="note">
      This is an approximate educational calculation.
      Please confirm pregnancy dates with your healthcare provider.
    </p>
  </section>
)}


      {pregnancy && !details && (
        <p className="message">
          Please check the LMP date. It must be within the supported
          pregnancy calculation range.
        </p>
      )}
    </div>
  );
}

export default PregnancyTracker;
