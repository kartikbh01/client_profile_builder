
import type { ReactNode } from "react";
import type { Template2Profile } from "@/types/profile";

interface ProfileTemplate2Props {
    profile: Template2Profile;
}

function SectionCard({
    title,
    children,
    accent = "cyan",
    className = "",
}: {
    title: string;
    children: ReactNode;
    accent?: "cyan" | "purple";
    className?: string;
}) {
    return (
        <section
            className={`break-inside-avoid rounded-md border border-[#D6E0EE] border-l-[7px] bg-white px-5 py-4 shadow-[0_2px_4px_rgba(15,35,65,0.12)] ${accent === "cyan"
                ? "border-l-[#00B8E4]"
                : "border-l-[#6425F5]"
                } ${className}`}
        >
            <h2 className="mb-4 text-sm font-bold uppercase leading-snug tracking-wide text-[#0B1F46]">
                {title}
            </h2>

            {children}
        </section>
    );
}

function BulletList({ items }: { items: string[] }) {
    return (
        <ul className="space-y-1.5">
            {items.map((item, index) => (
                <li
                    key={`${item}-${index}`}
                    className="relative pl-3 text-[12px] leading-[1.55]  before:absolute before:left-0  before:content-['•']"
                >
                    {item}
                </li>
            ))}
        </ul>
    );
}

function SidebarSection({
    title,
    children,
    separated = false,
}: {
    title: string;
    children: ReactNode;
    separated?: boolean;
}) {
    return (
        <section
            className={
                separated
                    ? "mt-7 border-t border-white/30 pt-5"
                    : "mt-7"
            }
        >
            <h2 className="mb-4 text-[11px] font-bold uppercase tracking-wide text-[#B9D8F2]">
                {title}
            </h2>

            {children}
        </section>
    );
}

export function ProfileTemplate2({ profile }: ProfileTemplate2Props) {
    const data = profile.template_data;

    return (
        <div className="mx-auto w-full max-w-[1000px] overflow-hidden rounded-xl border border-[#D6E0EE] shadow-xl">
            <article className="grid grid-cols-1 md:grid-cols-[27%_73%]">

                {/* Sidebar */}
                <aside className="bg-[#0B1F46] px-7 py-8 text-white sm:px-8 md:px-6">
                    {/* Logo */}
                    <div className="mb-9 flex justify-center">
                        <img
                            src="/images/omnireach-logo.webp"
                            alt="OmniReach"
                            className="h-auto w-full max-w-[135px] object-contain"
                        />
                    </div>

                    {/* Candidate identity */}
                    <header className="mb-8">
                        <h1 className="text-[23px] font-bold uppercase leading-tight tracking-wide">
                            {profile.name}
                        </h1>

                        <p className="mt-3 text-[12px] font-semibold leading-relaxed text-[#C4D8F0]">
                            {profile.role}
                        </p>
                    </header>

                    {/* Total experience */}
                    <section className="border-t border-white/30 pt-5">
                        <h2 className="text-[10px] font-bold uppercase tracking-wide text-[#B9D8F2]">
                            Total Experience
                        </h2>

                        <p className="mt-2 text-[22px] font-bold">
                            {data.total_experience}{" "}
                            {data.total_experience === 1 ? "Year" : "Years"}
                        </p>
                    </section>

                    {/* Location */}
                    <SidebarSection title="Location">
                        <p className="text-[12px] leading-relaxed text-white">
                            {profile.place}
                        </p>
                    </SidebarSection>

                    {/* Email */}
                    <SidebarSection title="Email ID">
                        <p className="break-all text-[11px] leading-relaxed text-white">
                            {data.email}
                        </p>
                    </SidebarSection>

                    {/* Education and languages */}
                    <SidebarSection title="Education & Languages">
                        <div className="space-y-4">
                            {data.education.map((item, index) => (
                                <div key={`${item.degree}-${index}`}>
                                    <p className="text-[11px] font-medium leading-relaxed text-white">
                                        • {item.degree}
                                    </p>
                                    <p className="pl-3 text-[11px] leading-relaxed text-[#C4D8F0]">
                                        {item.institute}
                                    </p>
                                </div>
                            ))}

                            {data.languages.length > 0 && (
                                <div>
                                    <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-[#B9D8F2]">
                                        Languages
                                    </p>
                                    <p className="text-[11px] leading-relaxed text-white">
                                        {data.languages.join(" | ")}
                                    </p>
                                </div>
                            )}
                        </div>
                    </SidebarSection>

                    {/* Skill summary */}
                    <SidebarSection title="Skill Summary" separated>
                        <BulletList items={data.skill_summary} />
                    </SidebarSection>
                </aside>

                {/* Main content */}
                <main className="min-w-0 space-y-5 bg-slate-50 px-6 py-8 sm:px-8 md:px-7 md:py-10">

                    {/* Professional heading */}
                    <header className="mb-5 pb-3">
                        <h1 className="text-[23px] font-bold leading-tight text-[#0B1F46] sm:text-[26px]">
                            {profile.role}
                        </h1>

                        <p className="mt-3 text-[12px] leading-relaxed tracking-wide text-[#617493]">
                            {data.professional_subtitle}
                        </p>
                    </header>

                    {/* Professional summary */}
                    <SectionCard
                        title="Professional Summary"
                        accent="cyan"
                    >
                        <p className="whitespace-pre-line text-[12px] leading-[1.6] text-[#14284B] text-justify">
                            {data.professional_summary}
                        </p>
                    </SectionCard>

                    {/* Recent experience */}
                    <SectionCard
                        title="Recent Experience & Roles, Responsibilities"
                        accent="purple"
                    >
                        <div className="space-y-4">
                            {data.recent_experience.map((experience, index) => (
                                <div key={`${experience.company}-${index}`}>
                                    <p className="text-[12px] leading-[1.6] text-[#14284B]">
                                        <span className="font-bold">
                                            {experience.company}
                                        </span>
                                        {" | "}
                                        <span className="font-semibold">
                                            {experience.role}
                                        </span>
                                    </p>

                                    <div className="mt-2">
                                        <BulletList
                                            items={experience.description}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SectionCard>

                    {/* Current project experience */}
                    <SectionCard
                        title="Current Project Experience"
                        accent="cyan"
                    >
                        <div className="space-y-5">
                            {data.current_project_experience.map((project, index) => (
                                <div
                                    key={`${project.company}-${project.project_title}-${index}`}
                                >
                                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                                        <h3 className="text-[12px] font-bold leading-relaxed text-[#0B1F46]">
                                            {project.company} | {project.project_title}
                                        </h3>

                                        {project.date_range && (
                                            <span className="text-[10px] text-[#617493]">
                                                {project.date_range}
                                            </span>
                                        )}
                                    </div>

                                    <div className="mt-2">
                                        <BulletList
                                            items={project.responsibilities}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SectionCard>

                    {/* Previous work experience */}
                    <SectionCard
                        title="Previous Work Experience"
                        accent="purple"
                    >
                        <div className="space-y-5">
                            {data.previous_work_experience.map((experience, index) => (
                                <div
                                    key={`${experience.company}-${experience.project_title}-${index}`}
                                    className="break-inside-avoid"
                                >
                                    <h3 className="text-[12px] font-bold leading-relaxed text-[#0B1F46]">
                                        {String(index + 1).padStart(2, "0")}.{" "}
                                        {experience.company} | {experience.project_title}
                                    </h3>

                                    <p className="mt-2 text-[11px] font-semibold text-[#42688E]">
                                        Role: {experience.role}
                                    </p>

                                    {experience.technologies.length > 0 && (
                                        <p className="mt-2 text-[10px] leading-relaxed text-[#617493]">
                                            {experience.technologies.join(", ")}
                                        </p>
                                    )}

                                    <div className="mt-3">
                                        <BulletList
                                            items={experience.responsibilities}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SectionCard>

                    {/* Core technical strengths */}
                    <SectionCard
                        title="Core Technical Strengths"
                        accent="cyan"
                    >
                        <BulletList items={data.core_technical_strengths} />
                    </SectionCard>

                    {/* Footer */}
                    <footer className="border-t border-[#D6E0EE] pt-4 text-right text-[9px] font-bold uppercase tracking-wider text-[#617493]">
                        OMNIREACH <span className="mx-1">|</span>{" "}
                        {profile.name}
                    </footer>
                </main>
            </article>
        </div>
    );
}
