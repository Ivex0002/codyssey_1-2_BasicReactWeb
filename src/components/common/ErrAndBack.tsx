import { useNavigate } from "react-router-dom";
import StateView from "./StateView";
import { useEffect, useState } from "react";

interface ErrAndBackProps {
  description: string;
  time?: number;
}
export function ErrAndBack({ description, time = 5 }: ErrAndBackProps) {
  const navigate = useNavigate();
  const [t, setT] = useState(time);

  useEffect(() => {
    const interval = setInterval(() => {
      setT((prev) => prev - 1);
    }, 1000);

    const timer = setTimeout(() => {
      navigate(-1);
    }, time * 1000);
    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [time]);

  return (
    <StateView
      type="error"
      description={`${description}${t}초 후 이전 페이지로 이동합니다`}
    />
  );
}
