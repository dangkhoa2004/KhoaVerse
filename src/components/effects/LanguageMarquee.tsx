import { SkillIcon } from "@/components/ui/SkillIcon";
import { languages } from "@/data/skills";

/** Dải ngôn ngữ chạy ngang. Danh sách đầy đủ nằm trong phần Kỹ năng nên phần này ẩn với trình đọc màn hình. */
export function LanguageMarquee({ reverse = false }: { reverse?: boolean }) {
  return (
    <div aria-hidden="true" className="marquee overflow-clip border-y border-line py-5">
      <div className={`marquee-track ${reverse ? "[animation-direction:reverse]" : ""}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {languages.map((language) => (
              <span
                key={language.name}
                className="flex items-center gap-4 px-8 font-display text-3xl font-semibold text-[#5d6a8c] [font-stretch:115%] sm:text-4xl"
              >
                <SkillIcon name={language.icon} />
                {language.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
