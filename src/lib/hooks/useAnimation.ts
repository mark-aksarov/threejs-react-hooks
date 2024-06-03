import { useEffect } from "react";

export default function useAnimation(fn: () => void) {
  useEffect(() => {
    let handle: number;

    function run() {
      fn();
      handle = requestAnimationFrame(run);
    }
    handle = requestAnimationFrame(run);

    return () => {
      cancelAnimationFrame(handle);
    }
  }, [fn])
}