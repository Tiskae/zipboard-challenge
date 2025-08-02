import clsx from "clsx";
import * as styles from "./FAQItem.module.scss";

type FAQItemProps = {
  title: string;
  details: string;
  themeMode?: "light" | "dark";
};

const FAQItem: React.FC<FAQItemProps> = ({ title, details, themeMode }) => {
  return (
    <details className={styles.item}>
      <summary className={styles.item__summary}>
        <p>{title}</p>
        <div className={clsx(styles.item__icon, themeMode === "dark" && styles.white)}>
          <span className={styles.item__icon__vertical} />
          <span className={styles.item__icon__horizontal} />
        </div>
      </summary>
      <p className={styles.item__details}>{details}</p>
    </details>
  );
};
export default FAQItem;
