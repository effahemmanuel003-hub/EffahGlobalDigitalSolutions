import { useEffect, useState } from 'react';
import { api } from './api';

// Fetches data from the backend, falling back to the provided `fallback`
// value (so the admin UI works even before the backend is deployed).
export function useAdminData(path, fallback = []) {
  const [data, setData] = useState(fallback);
  const [loading, setLoading] = useState(true);
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    let alive = true;
    api(path)
      .then((res) => {
        if (!alive) return;
        const list = Array.isArray(res) ? res : res.items ? res.items : res;
        setData(list);
        setOffline(false);
      })
      .catch(() => {
        if (alive) setOffline(true);
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [path]);

  return { data, setData, loading, offline };
}
