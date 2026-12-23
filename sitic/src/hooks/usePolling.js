import { useEffect } from 'react';

export function usePolling(callback, delayMs = 30000) {
  useEffect(() => {
    callback();
    const id = setInterval(callback, delayMs);
    return () => clearInterval(id);
  }, [callback, delayMs]);
}