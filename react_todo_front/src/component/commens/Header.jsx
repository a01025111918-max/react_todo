import { Link } from "react-router-dom";
/*단위적으로 css적용할 때는 module을 씀 */
import styles from "./header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div>
        <div className={styles.site_logo}>
          {/* <Link to="/">todo app</Link> -> a태그임*/}
          <Link to="/">todo app</Link>
        </div>
        <nav className={styles.nav}>
          <Link to="/regist">할일등록</Link>
          <Link to="#">메뉴2</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
