// ResultModel.jsx
import { forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
import styles from "./ResultModel.module.css"; // tạo file css riêng cho modal

const ResultModel = forwardRef(function ResultModel(
  { result, targetTime, stopTime },
  ref
) {
  const dialogRef = useRef();

  useImperativeHandle(ref, () => ({
    open() {
      if (dialogRef.current) {
        dialogRef.current.showModal();
      }
    },
    close() {
      if (dialogRef.current) {
        dialogRef.current.close();
      }
    },
  }));

  return createPortal(
    <dialog ref={dialogRef} className={styles.modal}>
      <h2 className={styles.title}>{result}</h2>
      <p>
        Thời gian đích:{" "}
        <span className={styles.highlight}>{targetTime} second</span>
      </p>
      <p>
        Bạn đã dừng tại:{" "}
        <span className={styles.highlight}>{stopTime} second</span>
      </p>
      <button
        className={styles.closeBtn}
        onClick={() => dialogRef.current.close()}
      >
        Close
      </button>
    </dialog>,
    document.getElementById("modal")
  );
});

export default ResultModel;
