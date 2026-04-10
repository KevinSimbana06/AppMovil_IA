import { useEffect, useState } from 'react';

type AttendanceStatus = 'idle' | 'success' | 'error';

export interface UseAttendanceReturn {
  currentDateTime: Date;
  isRegistered: boolean;
  status: AttendanceStatus;
  message: string;
  markAttendance: () => void;
}

export function useAttendance(): UseAttendanceReturn {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [isRegistered, setIsRegistered] = useState(false);
  const [status, setStatus] = useState<AttendanceStatus>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000); // Actualizar cada segundo

    return () => clearInterval(interval);
  }, []);

  const isWithinClassHours = (date: Date): boolean => {
    const hour = date.getHours();
    return hour >= 15 && hour < 18; // 3:00 PM a 6:00 PM
  };

  const markAttendance = () => {
    if (isRegistered) return; // Ya registrado

    if (isWithinClassHours(currentDateTime)) {
      setIsRegistered(true);
      setStatus('success');
      setMessage('Asistencia registrada correctamente');
    } else {
      setStatus('error');
      setMessage('Fuera de horario de clase');
    }
  };

  return {
    currentDateTime,
    isRegistered,
    status,
    message,
    markAttendance,
  };
}