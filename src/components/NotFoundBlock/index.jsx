
import styles from './NotFoundBlock.module.scss';


function NotFoundBlock() {
    return (
        <div className={styles.root}>
            <img src="search.png" alt="search" className={styles.icon} />
            <h1 className={styles.text}>
                Don't have access to view this page.
            </h1>
        </div>
    )
}
export default NotFoundBlock;