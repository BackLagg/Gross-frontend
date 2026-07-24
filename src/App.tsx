import { useGetHealthQuery } from '@/store/api';
import styles from './App.module.scss';

export function App() {
  const { data, isLoading, isError } = useGetHealthQuery();

  return (
    <main className={styles.root}>
      <h1 className={styles.title}>GrossTrack</h1>
      <p className={styles.subtitle}>Frontend · React + Vite + RTK Query</p>
      <section className={styles.status}>
        {isLoading && <span>Загрузка...</span>}
        {isError && <span className={styles.error}>Backend недоступен</span>}
        {data && (
          <span>
            {data.service}: {data.status}
          </span>
        )}
      </section>
    </main>
  );
}
