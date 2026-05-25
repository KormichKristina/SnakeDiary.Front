import styles from '../Styles/HeaderStyles.module.css'
import globalStyles from '../Styles/GlobalStyles.module.css'


export default function Header(){
    return (
    <header className={`${styles["header"]} source-code-pro`}>
        <div className={styles["header-content"]}>
            <div className={styles["logo-container"]}>
                <img src="/img/animal.png"/>
            </div>

            <nav className={styles["header-nav"]}>
                <button>About us</button>
                <button>Wiki</button>
                <button className={globalStyles["custom-button"]}><a href="login">Sign in</a></button>
            </nav>
        </div>
        
        
    </header>
    );
}