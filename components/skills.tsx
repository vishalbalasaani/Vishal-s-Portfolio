"use client";

import SectionHeading from "./section-heading";
import Image from "next/image";

type Skill = {
  name: string;
  logo: string;
  invert?: boolean;
};

const primarySkills: Skill[] = [
  { name: "Next.js", logo: "/skills/nextjs.svg" },
  { name: "React.js", logo: "/skills/react.svg" },
  { name: "TypeScript", logo: "/skills/typescript.svg" },
  { name: "JavaScript", logo: "/skills/javascript.svg" },
  { name: "HTML", logo: "/skills/html.svg" },
  { name: "CSS", logo: "/skills/css.svg" },
  { name: "n8n", logo: "/skills/n8n.svg" },
  { name: "Python", logo: "/skills/python.svg" },
];

const secondarySkills: Skill[] = [
  { name: "Java", logo: "/skills/java.svg" },
  { name: "Firebase", logo: "/skills/firebase.svg" },
  { name: "Supabase", logo: "/skills/supabase.svg" },
  { name: "Git", logo: "/skills/git.svg" },
  { name: "GitHub", logo: "/skills/github.svg", invert: true },
  { name: "Google Workspace", logo: "/skills/google-icon.svg" },
  { name: "VS Code", logo: "/skills/vscode-icon.svg" },
];

const SkillItem = ({ skill }: { skill: Skill }) => (
  <div className="group/item flex flex-col items-center justify-center gap-3 shrink-0 select-none cursor-default">
    <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center transition-all duration-300 ease-out group-hover/item:-translate-y-1.5 group-hover/item:scale-110">
      <div className="absolute inset-1 rounded-full bg-white/0 group-hover/item:bg-white/[0.06] blur-md transition-colors duration-300 pointer-events-none" />
      <Image
        src={skill.logo}
        alt={skill.name}
        width={44}
        height={44}
        className={`relative w-10 h-10 sm:w-11 sm:h-11 object-contain opacity-90 group-hover/item:opacity-100 transition-opacity duration-200 ${
          skill.invert ? "brightness-0 invert" : ""
        }`}
      />
    </div>
    <span className="text-xs sm:text-[13px] font-medium text-muted group-hover/item:text-foreground transition-colors duration-200 whitespace-nowrap tracking-wide">
      {skill.name}
    </span>
  </div>
);

const MarqueeRow = ({
  items,
  direction = "left",
}: {
  items: Skill[];
  direction?: "left" | "right";
}) => {
  // Repeat twice inside each half so one half always exceeds even ultrawide viewports
  const half = [...items, ...items];

  return (
    <div className="marquee-row relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] py-2 touch-pan-y">
      <div
        className={`flex w-max ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        <div className="flex shrink-0 items-center gap-10 sm:gap-14 pr-10 sm:pr-14">
          {half.map((skill, idx) => (
            <SkillItem key={`${skill.name}-a-${idx}`} skill={skill} />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="flex shrink-0 items-center gap-10 sm:gap-14 pr-10 sm:pr-14"
        >
          {half.map((skill, idx) => (
            <SkillItem key={`${skill.name}-b-${idx}`} skill={skill} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default function Skills() {
  return (
    <section id="skills" className="py-8 md:py-11">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          label="Skills & Tools"
          title="Technologies I Work With"
          description="The languages, frameworks, and automation platforms I use in production."
        />

        <div className="space-y-6">
          <MarqueeRow items={primarySkills} direction="left" />
          <MarqueeRow items={secondarySkills} direction="right" />
        </div>
      </div>
    </section>
  );
}
