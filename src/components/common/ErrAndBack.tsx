import { useNavigate } from "react-router-dom";
import StateView from "./StateView";
import { useEffect, useState } from "react";

interface ErrAndBackProps {
  description: string;
  time?: number;
}
export function ErrAndBack({ description, time }: ErrAndBackProps) {
  const navigate = useNavigate();
  const initT = time ?? 5;
  const [t, setT] = useState(initT);

  useEffect(() => {
    const interval = setInterval(() => {
      setT((prev) => prev - 1);
    }, 1000);

    const timer = setTimeout(() => {
      navigate(-1);
    }, initT * 1000);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  });
  return (
    <StateView
      type="error"
      description={`${description}${t}초 후 이전 페이지로 이동합니다`}
    />
  );
}
