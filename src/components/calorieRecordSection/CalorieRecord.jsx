import styles from "./CalorieRecord.module.css";
import CalorieRecordDate from "./CalorieRecordDate";
import StyledRecordCell from "../common/StyledRecordCell";

function CalorieRecord({ date, meal, content, calories }) {
  const isValidCalories = calories >= 0;

  return (
    <ul className={styles.record}>
      <li>
        <CalorieRecordDate date={date} />
      </li>

      {isValidCalories ? (
        <>
          <li className={styles["record-calories"]}>{meal}</li>
          <li>{content}</li>
        </>
      ) : (
        <>
          <li></li>
          <li>Invalid Calories</li>
        </>
      )}

      <li>
        <StyledRecordCell className={styles["styled-record-cell"]}>
          {calories}
        </StyledRecordCell>
      </li>
    </ul>
  );
}

export default CalorieRecord;
