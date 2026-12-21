import { useEffect, useState } from 'react';
import axios from 'axios';
import { Loader2 } from 'lucide-react';

export default function ColdStartBanner() {
  const [isWakingUp, setIsWakingUp] = useState(false);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    const healthUrl = apiUrl.replace(/\/api\/?$/, '') + '/health';

    const timer = setTimeout(() => setIsWakingUp(true), 2500);

    axios
      .get(healthUrl)
      .catch(() => {})
      .finally(() => {
        clearTimeout(timer);
        setIsWakingUp(false);
      });

    return () => clearTimeout(timer);
  }, []);

  if (!isWakingUp) return null;

  return (
    <div className="bg-accent text-white text-sm py-2 px-4 flex items-center justify-center gap-2">
      <Loader2 className="w-4 h-4 animate-spin" />
      <span>Waking up the server on free hosting (~30s). Thanks for your patience!</span>
    </div>
  );
}