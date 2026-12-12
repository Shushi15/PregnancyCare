
function PregnancyTips() {
  const trimesterTips = [
    {
      title: "First Trimester",
      period: "Weeks 1–12",
      icon: "🌱",
      tips: [
        "Take folic acid as recommended by your doctor.",
        "Eat small, frequent meals if you experience nausea.",
        "Get enough rest and stay hydrated.",
        "Attend your early pregnancy checkups."
      ]
    },
    {
      title: "Second Trimester",
      period: "Weeks 13–27",
      icon: "🌷",
      tips: [
        "Continue eating a balanced and nutritious diet.",
        "Stay active with doctor-approved physical activity.",
        "Attend regular prenatal checkups.",
        "Discuss any new symptoms with your doctor."
      ]
    },
    {
      title: "Third Trimester",
      period: "Weeks 28–Birth",
      icon: "🤰",
      tips: [
        "Prepare your hospital bag in advance.",
        "Discuss your birth plan with your healthcare provider.",
        "Get adequate rest and comfortable sleep.",
        "Keep attending your prenatal appointments."
      ]
    }
  ];

  const selfCareTips = [
    {
      icon: "😴",
      title: "Get Enough Sleep",
      description: "Maintain a comfortable sleep routine and ask your doctor about safe sleeping positions."
    },
    {
      icon: "🚶‍♀️",
      title: "Stay Gently Active",
      description: "Choose suitable activities such as walking if your healthcare provider says they are safe."
    },
    {
      icon: "💧",
      title: "Stay Hydrated",
      description: "Drink enough water throughout the day."
    },
    {
      icon: "💗",
      title: "Care for Your Emotions",
      description: "Take time to relax and talk to someone you trust when you need support."
    }
  ];

  return (
    <div className="app tips-page">
      <section className="card tips-hero">
        <span className="tips-hero-icon">🌸</span>
        <p className="hero-label">A LITTLE GUIDANCE FOR EVERY MILESTONE</p>
        <h2>Pregnancy Tips & Care</h2>
        <p>
          Every stage of pregnancy is special.
          Explore simple educational tips to support
          your wellbeing throughout this journey.
        </p>
      </section>

      <section className="card">
        <h2>Tips for Every Trimester 🌷</h2>
        <p>Helpful reminders for each stage of pregnancy.</p>

        <div className="trimester-grid">
          {trimesterTips.map((item) => (
            <div className="trimester-card" key={item.title}>
              <span className="tips-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <span className="trimester-period">{item.period}</span>

              <ul>
                {item.tips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Daily Self-Care 💗</h2>
        <div className="self-care-grid">
          {selfCareTips.map((item) => (
            <div className="self-care-card" key={item.title}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="warning-card">
        <h2>⚠️ Warning Signs to Take Seriously</h2>
        <p>
          Seek prompt medical advice if you experience
          vaginal bleeding, severe abdominal pain,
          severe headache, vision changes, fever,
          fluid leaking, or reduced baby movements
          after you have started feeling regular movements.
        </p>
        <p>
          For heavy bleeding, severe pain, fainting,
          seizures or other emergency symptoms,
          seek emergency medical care immediately.
          Do not wait for your next appointment.
        </p>
      </section>

      <section className="tips-note">
        <h3>💕 Remember</h3>
        <p>
          Every pregnancy is different. These tips are
          for general education and do not replace
          personalized advice from your doctor or midwife.
        </p>
      </section>
    </div>
  );
}

export default PregnancyTips;
