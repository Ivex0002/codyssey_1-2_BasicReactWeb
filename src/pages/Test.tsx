import { useEffect, useState } from "react";
import { api } from "../api/api";

// todo cors 때문에 로컬호스트 요청이 막힘
// >> proxy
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
