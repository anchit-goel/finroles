import { useState, useEffect } from "react";

export default function useCountUp(targetString, duration = 2000, start = false) {
  const [prevTargetString, setPrevTargetString] = useState(targetString);
  const [count, setCount] = useState(() => {
    const match = targetString.match(/^([^\d]*)([\d,.]+)([^\d]*)$/);
    if (match) {
      return `${match[1]}0${match[3]}`;
    }
    return targetString;
  });

  // Adjust state during render when targetString changes (React 19 best practice)
  if (targetString !== prevTargetString) {
    setPrevTargetString(targetString);
    const match = targetString.match(/^([^\d]*)([\d,.]+)([^\d]*)$/);
    setCount(match ? `${match[1]}0${match[3]}` : targetString);
  }

  useEffect(() => {
    if (!start) {
      return;
    }

    const match = targetString.match(/^([^\d]*)([\d,.]+)([^\d]*)$/);
    if (!match) {
      return;
    }

    const prefix = match[1];
    const rawNumberStr = match[2].replace(/,/g, "");
    const suffix = match[3];
    const isFloat = rawNumberStr.includes(".");
    const targetNumber = parseFloat(rawNumberStr);

    if (isNaN(targetNumber)) {
      return;
    }

    let startTimestamp = null;
    let frameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing out cubic: 1 - Math.pow(1 - progress, 3)
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentNumber = easedProgress * targetNumber;
      
      const formattedValue = isFloat
        ? currentNumber.toFixed(match[2].split(".")[1].length)
        : Math.floor(currentNumber).toString();

      const formattedNumber = match[2].includes(",")
        ? formattedValue.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        : formattedValue;

      setCount(`${prefix}${formattedNumber}${suffix}`);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        frameId = window.requestAnimationFrame(() => {
          setCount(targetString);
        });
      }
    };

    frameId = window.requestAnimationFrame(step);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [targetString, duration, start]);

  return count;
}


