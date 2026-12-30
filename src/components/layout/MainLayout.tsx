import { Outlet } from "react-router-dom";
import { SmoothScroll } from "../common/SmoothScroll";
import { Header } from "./Header";
import { RoundBox } from "./RoundBox";
import { Background } from "./Background";

export function MainLayout() {
  return (
    <div className="fixed inset-0 isolate">
      <Background />

      <SmoothScroll className="relative h-full scrollbar-transparent">
        <div className="mx-auto flex w-full flex-col px-4 pb-4 sm:px-6 md:px-8 lg:px-12 xl:max-w-7xl 2xl:max-w-[1600px] min-w-75">
          <Header />
          <RoundBox>
            <Outlet />
          </RoundBox>
        </div>
      </SmoothScroll>
    </div>
  );
}
