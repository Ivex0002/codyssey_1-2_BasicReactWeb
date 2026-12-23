import { useEffect, useState } from "react";
import { api } from "../api/api";

export function Test() {
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const data = await api.functions.v1.board.GET();
      setResult(data);
    })();
  }, []);
  return <div>{result}</div>;
}
