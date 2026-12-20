"use client";

import { useTranslations } from "next-intl";

type Skill = { name: string; isAi: boolean };

const SkillsTab = () => {
  const t = useTranslations("home.about.skills");

  const regularSkills: string[] = t.raw("items");
  const aiSkills: string[] = t.raw("aiItems");

  const toSkills = (names: string[], isAi = false): Skill[] =>
    names.map((name) => ({ name, isAi }));

  // "Planet" layout: short rows at the poles, wider rows towards the center,
  // AI tools form the equator
  const middle = Math.ceil(regularSkills.length / 2);
  const top = regularSkills.slice(0, middle);
  const bottom = regularSkills.slice(middle);
  const topSplit = Math.floor(top.length * 0.4);
  const bottomSplit = Math.ceil(bottom.length * 0.6);

  const rows: Skill[][] = [
    toSkills(top.slice(0, topSplit)),
    toSkills(top.slice(topSplit)),
    toSkills(aiSkills, true),
    toSkills(bottom.slice(0, bottomSplit)),
    toSkills(bottom.slice(bottomSplit)),
  ].filter((row) => row.length > 0);

  const sizeClasses = [
    "text-[16px] sm:text-[17px] md:text-[18px] lg:text-[21px]",
    "text-[14px] sm:text-[15px] md:text-[16px] lg:text-[17px]",
    "text-[15px] sm:text-[16px] md:text-[17px] lg:text-[19px]",
    "text-[17px] sm:text-[18px] md:text-[19px] lg:text-[23px]",
  ];

  let skillIndex = 0;

  return (
    <div className="w-full flex flex-col lg:flex-row gap-[32px] lg:items-center">
      {/* left part and header */}
      <div className="flex-1 flex flex-col gap-[16px] md:gap-[24px]">
        <h2
          className="text-[26px] sm:text-[32px] md:text-[42px] lg:text-[54px] font-semibold leading-[1.1] text-[var(--white)]"
        >
          <span className="font-bold mr-[8px]">{t("titleBold")}</span>
          <span className="font-bold text-[var(--main-back)]">{t("titleRest")}</span>
        </h2>

        <p
          className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] leading-[1] text-[var(--white)]"
        >
          {t("description")}
        </p>
      </div>

      {/* right part: skills planet */}
      <div className="flex-1 flex justify-center">
        <div className="relative w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] aspect-square flex items-center justify-center">
          {/* planet body */}
          <div
            aria-hidden
            className="absolute inset-0 rounded-full border border-[rgba(249,249,249,0.12)]"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(232,80,2,0.22) 0%, rgba(13,13,13,0.18) 55%, rgba(13,13,13,0.32) 100%)",
            }}
          />
          {/* orbit ring */}
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 w-[106%] sm:w-[118%] h-[34%] -translate-x-1/2 -translate-y-1/2 -rotate-[14deg] rounded-[50%] border-[2px] border-[rgba(232,80,2,0.35)] pointer-events-none"
          />

          <div className="relative flex flex-col items-center gap-y-[10px] md:gap-y-[14px] px-[4%]">
            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="flex flex-wrap items-baseline justify-center gap-x-[12px] sm:gap-x-[14px] md:gap-x-[16px] gap-y-[6px]"
              >
                {row.map((skill) => {
                  const size = sizeClasses[skillIndex++ % sizeClasses.length];

                  return (
                    <span
                      key={skill.name}
                      className={`
                        ${size} leading-[1.1] whitespace-nowrap transition-all duration-300 hover:scale-110 cursor-default hover:cursor-pointer
                        ${skill.isAi
                      ? "text-[var(--main-first)] font-semibold hover:text-[var(--white)]"
                      : "text-[var(--white)] font-medium hover:text-[var(--main-first)]"}
                      `}
                    >
                      {skill.name}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsTab;
