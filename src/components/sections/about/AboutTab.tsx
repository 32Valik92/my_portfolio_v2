"use client";

import { useTranslations } from "next-intl";

import { EducationItem } from "@/types";

const AboutTab = () => {
  const t = useTranslations("home.about");

  const educationItems: EducationItem[] = t.raw("education.items");
  const rawData = t.raw("leftColumnDescription");

  const descriptionParagraphs: string[] = Array.isArray(rawData)
    ? (rawData as string[])
    : [];

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[4fr_2.2fr_3fr] gap-y-[28px] md:gap-x-[32px] xl:gap-x-[25px]">
      {/* left tab */}
      <div className="md:col-span-2 xl:col-span-1 flex flex-col">
        <div className="flex flex-col gap-[20px] md:gap-[24px] lg:gap-[32px]">
          <h2
            className="text-[28px] sm:text-[32px] md:text-[40px] lg:text-[40px] font-semibold leading-[0.85] text-[var(--white)]"
          >
            {t("leftColumnTitle")}
          </h2>
          <div
            className="text-[16px] sm:text-[18px] md:text-[20px] lg:text-[22px] sm:leading-[26px] md:leading-[30px] lg:leading-[32px] text-[var(--white)] space-y-[15px]"
          >
            {descriptionParagraphs.map((paragraph, index) => (
              <p className="leading-[1]" key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>

      {/* center tab */}
      <div
        className="min-w-0 flex flex-col gap-[24px] md:gap-[32px] pt-[24px] border-t-[3px] border-[var(--gray-3)] xl:pt-0 xl:border-t-0 xl:border-l-[3px] xl:border-r-[3px] xl:px-[20px]"
      >
        <h3 className="text-[26px] sm:text-[30px] md:text-[34px] lg:text-[40px] font-semibold leading-[0.85] text-[var(--white)]">
          {t("education.title")}
        </h3>
        <div className="space-y-[30px] sm:space-y-[20px] md:space-y-[30px]">
          {educationItems.map((item: EducationItem, index: number) => (
            <div
              key={index}
              className="bg-[var(--white)] rounded-[20px] px-[15px] py-[13px] flex flex-col gap-[8px] text-[var(--main-back)]"
            >
              <div className="flex flex-wrap justify-between items-center text-[13px] sm:text-[14px] md:text-[15px] gap-[8px]">
                <span
                  className="whitespace-nowrap px-[12px] sm:px-[15px] py-[5px] text-[14px] sm:text-[16px] rounded-[15px] bg-[var(--gray-3)] text-[var(--white)]"
                >
                  {item.period}
                </span>
                <span className="text-[14px] sm:text-[15px] md:text-[16px]">
                  {item.degree}
                </span>
              </div>
              <div className="text-[13px] sm:text-[14px] md:text-[14px] leading-[1.1]">
                {item.institution}
              </div>
              <div className="font-semibold text-[16px] sm:text-[17px] leading-[1]">
                {item.specialization}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* right tab */}
      <div className="min-w-0 flex flex-col pt-[24px] border-t-[3px] border-[var(--gray-3)] xl:pt-0 xl:border-t-0">
        <div>
          <h3
            className="text-[26px] sm:text-[30px] md:text-[34px] lg:text-[40px] font-semibold mb-[20px] md:mb-[24px] leading-[0.85] text-[var(--white)]"
          >
            {t("experience.title")}
          </h3>
          <div className="space-y-[16px] md:space-y-[20px]">
            <div className="w-full">
              <div className="flex flex-wrap justify-between items-center mb-[12px] md:mb-[16px] w-full gap-[10px]">
                <div
                  className="shrink-0 flex items-center justify-center w-[110px] sm:w-[125px] md:w-[135px] aspect-[200/106] bg-[var(--main-back)] text-[var(--white)] font-extrabold text-[18px] sm:text-[20px] md:text-[22px] tracking-[0.5px]"
                >
                  {t("experience.current.company")}
                </div>
                <div className="border-l-[1px] border-b-[1px] border-[var(--white)] px-[8px] md:px-[10px] font-semibold text-center whitespace-nowrap py-[4px] text-[12px] sm:text-[14px] md:text-[16px]">
                  {t("experience.active")}
                </div>
              </div>
              <div className="text-[18px] sm:text-[19px] md:text-[20px] font-bold mb-[20px] text-[var(--white)] flex flex-col">
                <span>{t("experience.current.position")}</span>
                <span className="text-[13px] sm:text-[14px] md:text-[15px] text-[var(--gray-4)] font-semibold">
                  {t("experience.current.type")} · {t("experience.current.company")}
                </span>
              </div>

              <ul className="space-y-[6px] md:space-y-[10px] text-[16px] sm:text-[18px] md:text-[20px] text-[var(--white)] list-disc pl-[20px]">
                {t.raw("experience.current.description").map(
                  (item: string, index: number) => (
                    <li className="leading-[1]" key={index}>{item}</li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutTab;
