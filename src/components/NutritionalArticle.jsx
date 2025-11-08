import React from "react";
import "./NutritionalArticle.css";

export default function NutritionalArticle() {
  const article = { 
    title: "Practical Nutrition for Everyday Health",
    author: " Dn Amna Khan",
  };

  return (
    <article className="nut-article">
      <header className="nut-header">
        <h1 className="nut-title">{article.title}</h1>
        <div className="nut-meta">
          <span>By {article.author}</span>
          <span>...</span>
        </div>
      </header>
      <section className="nut-intro">
        <p>
          Good nutrition is the foundation of health. Small, consistent
          changes to what you eat and how you plan meals can improve energy,
          mood, weight management, and long-term disease risk. This article
          provides practical, evidence-informed advice and a sample meal plan to
          help you build healthier habits.
        </p>
      </section>

      <section className="nut-section">
        <h2>Why Nutrition Matters</h2>
        <p>
          Nutrition fuels every cell in your body. Balanced eating supports
          immune function, cognitive performance, and recovery from illness or
          exercise. Poor dietary patterns are a major risk factor for chronic
          diseases such as type 2 diabetes, heart disease, and many cancers.
        </p>
      </section>

      <section className="nut-section">
        <h2>Macronutrients: Building Blocks of Meals</h2>
        <h3>Carbohydrates</h3>
        <p>
          Carbohydrates provide readily available energy. Prioritise whole
          grains, legumes, fruits, and vegetables over refined sugars and
          highly processed foods. Aim for fiber-rich carbs to support digestion
          and blood sugar control.
        </p>

        <h3>Proteins</h3>
        <p>
          Protein is essential for muscle repair, hormones, and enzymes. Include
          a protein source with each meal — e.g., eggs, dairy, fish, poultry,
          legumes, tofu, or lentils. Protein needs vary with age, activity and
          goals; typical adult needs range from 0.8–1.6 g/kg/day depending on
          activity and clinical context.
        </p>

        <h3>Fats</h3>
        <p>
          Healthy fats (monounsaturated and polyunsaturated) support brain
          health and absorption of fat-soluble vitamins. Use olive oil, nuts,
          seeds, fatty fish, and avocado; limit trans fats and excessive
          saturated fats.
        </p>
      </section>

      <section className="nut-section">
        <h2>Micronutrients: Vitamins & Minerals</h2>
        <p>
          Micronutrients are required in small amounts but are crucial for
          metabolism and health. Key examples:
        </p>
        <ul>
          <li><strong>Vitamin D:</strong> bone and immune health — consider testing and safe sun exposure; supplement when needed.</li>
          <li><strong>Iron:</strong> important for energy — include iron-rich foods (lentils, red meat, spinach) and pair with vitamin C to increase absorption.</li>
          <li><strong>Calcium & Magnesium:</strong> bone, muscle and nerve function — dairy, leafy greens, nuts, seeds.</li>
        </ul>
      </section>

      <section className="nut-section">
        <h2>Practical Meal Planning Tips</h2>
        <ul>
          <li>Plan meals ahead: batch-cook staples like rice, beans, and roasted vegetables.</li>
          <li>Build a balanced plate: half vegetables, one-quarter lean protein, one-quarter whole grains, plus a small healthy fat.</li>
          <li>Hydrate regularly — water is best. Limit sugary drinks.</li>
          <li>Use simple swaps: Greek yogurt for cream, fruit for dessert, wholegrain bread instead of white.</li>
        </ul>
      </section>

      <section className="nut-section">
        <h2>Sample One-Day Meal Plan</h2>

        <table className="meal-table" aria-label="Sample meal plan">
          <thead>
            <tr>
              <th>Meal</th>
              <th>Example</th>
              <th>Why it works</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Breakfast</td>
              <td>Oats with milk, banana, and chopped nuts</td>
              <td>Slow-release carbs + protein + healthy fat</td>
            </tr>
            <tr>
              <td>Snack</td>
              <td>Apple and a handful of almonds</td>
              <td>Fiber and healthy fat to curb hunger</td>
            </tr>
            <tr>
              <td>Lunch</td>
              <td>Grilled chicken, quinoa, mixed salad</td>
              <td>Lean protein + whole grain + vegetables</td>
            </tr>
            <tr>
              <td>Snack</td>
              <td>Carrot sticks with hummus</td>
              <td>Vegetables + plant protein</td>
            </tr>
            <tr>
              <td>Dinner</td>
              <td>Baked salmon, steamed broccoli, sweet potato</td>
              <td>Omega-3s + fiber + micronutrient-dense veg</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="nut-section">
        <h2>Behavioral Tips for Long-Term Success</h2>
        <ol>
          <li>Set small, measurable goals (e.g., add one vegetable to dinner daily).</li>
          <li>Track progress loosely — focus on patterns rather than perfection.</li>
          <li>Make the environment easy: keep healthy snacks visible and convenient.</li>
          <li>Seek professional help if you have medical conditions — a registered dietitian can personalize advice.</li>
        </ol>
      </section>

      <footer className="nut-footer">
        <div className="nut-actions">
          <button className="btn btn-save" aria-label="Save article">Save</button>
          <button className="btn btn-share" aria-label="Share article">Share</button>
        </div>
      </footer>
    </article>
  );
}
