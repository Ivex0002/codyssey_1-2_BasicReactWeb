import { FloatingBox } from "vive-floating-box";
import githubIcon from "../../asset/github.png";
import { HamburgerButton } from "../buttons/HamburgerButton";

export function Header() {
  return (
    <div className="h-30 sm:h-25 flex justify-center items-center bg-transparent w-full px-8 py-4">
      <div className="absolute left-4 sm:left-8">
        <HamburgerButton />
      </div>
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-8">
        <Title />
        <MyGitHubInfoBox />
      </div>
    </div>
  );
}

function Logo() {
  return (
    <img
      src="https://github.com/ivex0002.png"
      alt="logo"
      className="size-12 rounded-full"
    />
  );
}

function MyGitHubInfoBox() {
  return (
    <FloatingBox onlyActiveHover={true}>
      <a
        className="flex h-14 bg-amber-50 items-center w-63 justify-between p-1 rounded-[28px] cursor-pointer"
        title="git_link:ivex0002"
        href="https://github.com/Ivex0002"
        target="_blank"
      >
        <GitIcon />
        <Logo />
        <span className="text-2xl font-bold mb-1.5 mx-3 text-black">
          garam_kim
        </span>
      </a>
    </FloatingBox>
  );
}
function GitIcon() {
  return (
    <img src={githubIcon} alt="github icon" className="size-12 rounded-full" />
  );
}
function Title() {
  return (
    <span className="text-3xl sm:text-6xl font-bold">{document.title}</span>
  );
}
