
function Nutrition() {
  const nutrients = [
    {
      icon: "🥬",
      name: "Folic Acid",
      benefit: "Supports the development of your baby's brain and spinal cord.",
      foods: "Spinach, lentils, beans and fortified cereals."
    },
    {
      icon: "🥛",
      name: "Calcium",
      benefit: "Helps build your baby's bones and teeth.",
      foods: "Milk, yogurt, cheese and calcium-fortified foods."
    },
    {
      icon: "🍎",
      name: "Iron",
      benefit: "Helps your body make blood to carry oxygen.",
      foods: "Beans, lentils, leafy greens and well-cooked lean meat."
    },
    {
      icon: "🥚",
      name: "Protein",
      benefit: "Supports your baby's growth and development.",
      foods: "Eggs, beans, nuts, dairy and well-cooked meat."
    },
    {
      icon: "🐟",
      name: "Omega-3",
      benefit: "Supports your baby's brain and eye development.",
      foods: "Low-mercury fish such as salmon and sardines."
    },
    {
      icon: "🍊",
      name: "Vitamin C",
      benefit: "Supports immunity and helps your body absorb iron.",
      foods: "Oranges, guava, strawberries and tomatoes."
    }
  ];

  return (
    <div className="app nutrition-page">
      <section className="card nutrition-hero">
        <span className="nutrition-hero-icon">🥑</span>
        <p className="hero-label">NOURISH YOURSELF WITH LOVE</p>
        <h2>Healthy Eating During Pregnancy</h2>
        <p>
          Good nutrition supports your health and your baby's
          growth. Discover important nutrients and healthy
          food choices for your pregnancy journey.
        </p>
      </section>

      <section className="card">
        <h2>Essential Nutrients 🌿</h2>
        <p>Learn about nutrients that support a healthy pregnancy.</p>

        <div className="nutrient-grid">
          {nutrients.map((item) => (
            <div className="nutrient-card" key={item.name}>
              <span className="nutrient-icon">{item.icon}</span>
              <h3>{item.name}</h3>
              <p>{item.benefit}</p>
              <div className="food-source">
                <strong>Food sources:</strong>
                <p>{item.foods}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

     
<section className="food-guidance-grid">

  <div className="food-guidance-card healthy-foods">
    <div className="food-guidance-heading">
      <span>🥗</span>
      <div>
        <h2>Healthy Food Choices</h2>
        <p>Foods to enjoy during pregnancy</p>
      </div>
    </div>

    <div className="food-tip">
      <span>🍎</span>
      <p><strong>Fresh Fruits</strong> – Include a variety of washed fruits.</p>
    </div>

    <div className="food-tip">
      <span>🥦</span>
      <p><strong>Vegetables</strong> – Enjoy different colorful vegetables.</p>
    </div>

    <div className="food-tip">
      <span>🌾</span>
      <p><strong>Whole Grains</strong> – Choose oats, brown rice and whole wheat.</p>
    </div>

    <div className="food-tip">
      <span>🥚</span>
      <p><strong>Protein</strong> – Include well-cooked eggs, beans and lentils.</p>
    </div>

    <div className="food-tip">
      <span>🥛</span>
      <p><strong>Dairy</strong> – Choose pasteurized milk and yogurt.</p>
    </div>

    <div className="food-tip">
      <span>💧</span>
      <p><strong>Hydration</strong> – Drink enough safe, clean water.</p>
    </div>
  </div>

  <div className="food-guidance-card avoid-foods">
    <div className="food-guidance-heading">
      <span>⚠️</span>
      <div>
        <h2>Foods to Avoid or Limit</h2>
        <p>Important food safety reminders</p>
      </div>
    </div>

    <div className="food-tip">
      <span>🍷</span>
      <p><strong>Alcohol</strong> – Avoid alcohol during pregnancy.</p>
    </div>

    <div className="food-tip">
      <span>🥩</span>
      <p><strong>Raw Meat</strong> – Avoid raw or undercooked meat.</p>
    </div>

    <div className="food-tip">
      <span>🥚</span>
      <p><strong>Raw Eggs</strong> – Avoid raw or undercooked eggs.</p>
    </div>

    <div className="food-tip">
      <span>🥛</span>
      <p><strong>Unpasteurized Dairy</strong> – Choose pasteurized products.</p>
    </div>

    <div className="food-tip">
      <span>🐟</span>
      <p><strong>High-Mercury Fish</strong> – Avoid fish high in mercury.</p>
    </div>

    <div className="food-tip">
      <span>☕</span>
      <p><strong>Caffeine</strong> – Limit intake to 200 mg per day or less.</p>
    </div>
  </div>

</section>


      <section className="nutrition-note">
        <h3>💗 A Little Reminder</h3>
        <p>
          Every pregnancy is different. Nutritional needs can vary.
          Consult your doctor or a qualified dietitian before
          starting supplements or making major dietary changes.
        </p>
        <p>
          This page provides general educational information,
          not personalized medical advice.
        </p>
      </section>
    </div>
  );
}

export default Nutrition;
