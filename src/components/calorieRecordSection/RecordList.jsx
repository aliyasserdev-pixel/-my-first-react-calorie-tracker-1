import CalorieRecord from "./CalorieRecord";
import styles from "./RecordList.module.css";

function RecordList({ records }) {
  if (!records?.length) {
    return (
      <div className={styles.placeholder}>No records found for this date</div>
    );
  }

  return (
    <ul className={styles["record-list"]}>
      {records.map((record) => (
        <li key={record.id} className={styles["list-item"]}>
          <CalorieRecord
            date={record.date}
            meal={record.meal}
            content={record.content}
            calories={record.calories}
          />
        </li>
      ))}
    </ul>
  );
}

export default RecordList;
