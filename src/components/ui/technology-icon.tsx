
import {
  siPython,
  siC,
  siCplusplus,
  siJavascript,
  siTypescript,
  siDjango,
  siPostgresql,
  siHtml5,
  siTailwindcss,
  siReact,
  siNextdotjs,
  siPytorch,
  siNumpy,
  siPandas,
  siGit,
  siGithub,
  siDocker,
  siPostman,
  siLatex,
  siOverleaf,
  siKaggle,
  siJupyter,
  siCanvas,
} from "simple-icons";

import { cn } from "@/lib/utils";

const icons = {
  python: siPython,
  c: siC,
  cplusplus: siCplusplus,
  javascript: siJavascript,
  typescript: siTypescript,
  django: siDjango,
  postgresql: siPostgresql,
  html5: siHtml5,
  tailwindcss: siTailwindcss,
  react: siReact,
  nextdotjs: siNextdotjs,
  pytorch: siPytorch,
  numpy: siNumpy,
  pandas: siPandas,
  git: siGit,
  github: siGithub,
  docker: siDocker,
  postman: siPostman,
  latex: siLatex,
  overleaf: siOverleaf,
  kaggle: siKaggle,
  jupyter: siJupyter,
  canva: siCanvas,
};

type TechnologyIconProps = {
  name: string;
  className?: string;
};

export function TechnologyIcon({
  name,
  className,
}: TechnologyIconProps) {
  if (!Object.prototype.hasOwnProperty.call(icons, name)) {
    return null;
  }

  const icon = icons[name as keyof typeof icons];

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("size-4 shrink-0", className)}
    >
      <path d={icon.path} />
    </svg>
  );
}
