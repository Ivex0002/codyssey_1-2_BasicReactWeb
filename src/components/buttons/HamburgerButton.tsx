import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { MyMenu } from "../common/MyMenu";

export function HamburgerButton() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="메뉴 열기"
        className="cursor-pointer p-2 rounded-lg hover:bg-gray-500/10 dark:hover:bg-gray-400/30"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {isOpen && (
        <div className="absolute left-2 top-full z-1000 mt-2 w-48 rounded-xl border bg-white dark:bg-gray-900 p-2 shadow-lg">
          <MyMenu onNavigate={() => setIsOpen(false)} />
        </div>
      )}
    </div>
  );
}
