import { useState, useEffect, useRef, useCallback } from 'react';

export const useTimer = ({ initialSeconds = 180, onExpire, autoStart = true } = {}) => {
  const [secondsRemaining, setSecondsRemaining] = useState(initialSeconds);
  const [isActive, setIsActive] = useState(autoStart);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const intervalRef = useRef(null);

  useEffect(() => {
    setSecondsRemaining(initialSeconds);
    setElapsedSeconds(0);
    if (autoStart) setIsActive(true);
  }, [initialSeconds, autoStart]);

  useEffect(() => {
    if (isActive) {
      intervalRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsActive(false);
            if (onExpire) onExpire();
            return 0;
          }
          return prev - 1;
        });

        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isActive, onExpire]);

  const start = useCallback(() => setIsActive(true), []);
  const pause = useCallback(() => setIsActive(false), []);
  const reset = useCallback(
    (newSeconds = initialSeconds) => {
      setIsActive(false);
      setSecondsRemaining(newSeconds);
      setElapsedSeconds(0);
    },
    [initialSeconds]
  );

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = initialSeconds > 0 ? ((initialSeconds - secondsRemaining) / initialSeconds) * 100 : 0;
  const isUrgent = secondsRemaining <= 30 && secondsRemaining > 0;

  return {
    secondsRemaining,
    elapsedSeconds,
    formattedTime: formatTime(secondsRemaining),
    formattedElapsed: formatTime(elapsedSeconds),
    isActive,
    isUrgent,
    progress,
    start,
    pause,
    reset,
  };
};
