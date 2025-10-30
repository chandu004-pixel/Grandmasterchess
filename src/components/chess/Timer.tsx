"use client";

import React from 'react';

interface TimerProps {
  time: number;
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const Timer: React.FC<TimerProps> = ({ time }) => {
  return (
    <div className="text-xl font-mono bg-background text-foreground p-2 rounded-md shadow-inner">
      {formatTime(time)}
    </div>
  );
};

export default Timer;
