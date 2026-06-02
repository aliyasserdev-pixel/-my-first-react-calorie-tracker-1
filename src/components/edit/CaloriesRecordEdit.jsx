import { useState } from "react";
import styles from "./CaloriesRecordEdit.module.css";

const DEFAULT_VALUES = {
  date: "",
  meal: "Breakfast",
  content: "",
  calories: 0,
};

function CaloriesRecordEdit({ onFormSubmit, onCancel }) {
  const [mealRecord, setMealRecord] = useState(DEFAULT_VALUES);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setMealRecord((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onFormSubmit(mealRecord);
    setMealRecord(DEFAULT_VALUES);
  };

  const handleCancel = () => {
    setMealRecord(DEFAULT_VALUES);
    onCancel();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label htmlFor="date">Date:</label>
      <input
        type="date"
        id="date"
        name="date"
        value={mealRecord.date}
        onChange={handleChange}
      />

      <label htmlFor="meal">Meal:</label>
      <select
        id="meal"
        name="meal"
        value={mealRecord.meal}
        onChange={handleChange}
      >
        <option value="Breakfast">Breakfast</option>
        <option value="Lunch">Lunch</option>
        <option value="Dinner">Dinner</option>
        <option value="Snack">Snack</option>
      </select>

      <label htmlFor="content">Content:</label>
      <input
        type="text"
        id="content"
        name="content"
        value={mealRecord.content}
        onChange={handleChange}
      />

      <label htmlFor="calories">Calories:</label>
      <input
        type="number"
        id="calories"
        name="calories"
        value={mealRecord.calories}
        onChange={handleChange}
        className={`${styles["calories-input"]} ${
          mealRecord.calories < 0 ? styles.error : ""
        }`}
      />

      <div className={styles.footer}>
        <button type="submit">Add Record</button>

        <button
          type="button"
          className={styles.secondary}
          onClick={handleCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default CaloriesRecordEdit;
