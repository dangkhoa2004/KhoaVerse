import { useCallback, useEffect, useRef, useState } from "react";

/** Phản hồi khi một thao tác không thực hiện được: rung lắc, báo đỏ rồi trở lại bình thường. */
export function useDeny(duration = 1800) {
  const [denied, setDenied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const deny = useCallback(
    (element: HTMLElement) => {
      setDenied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setDenied(false), duration);
      if (document.documentElement.dataset.motion === "off") return;
      element.animate(
        { translate: ["0", "-7px", "7px", "-6px", "6px", "-3px", "3px", "0"], rotate: ["0deg", "-1.5deg", "1.5deg", "-1deg", "1deg", "0deg"] },
        { duration: 420, easing: "ease-out" },
      );
    },
    [duration],
  );

  return { denied, deny };
}
