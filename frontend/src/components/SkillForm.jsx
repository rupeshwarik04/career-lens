import { useState } from "react";

function SkillForm({ onAnalyze }) {
  const [skills, setSkills] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!skills.trim()) {
      alert("Please enter at least one skill.");
      return;
    }

    onAnalyze(skills);
  };

  return (
    <form className="analysis-card" onSubmit={handleSubmit}>
      <label htmlFor="skills">
        What skills do you currently have?
      </label>

      <textarea
        id="skills"
        placeholder="Example: Python, SQL, React, Machine Learning..."
        value={skills}
        onChange={(event) => setSkills(event.target.value)}
      />

      <button type="submit">
        Analyze My Career →
      </button>
    </form>
  );
}

export default SkillForm;