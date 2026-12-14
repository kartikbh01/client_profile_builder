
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
            className={`rounded-md border border-[#D6E0EE] border-l-[6px] bg-white px-5 py-4 shadow-[0_2px_4px_rgba(15,35,65,0.08)] ${accent === "cyan"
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
                    className="relative pl-3 text-[12px] leading-[1.55] before:absolute before:left-0 before:content-['•']"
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




function CandidateIdentity({
    profile,
    heading,
}: {
    profile: Template2Profile;
    heading?: string;
}) {
    return (
        <div className="flex items-center gap-8">
            {/* Logo */}
            <img
                src="/images/omnireach-logo.webp"
                alt="OmniReach"
                className="h-auto w-[150px] shrink-0 object-contain"
            />

            {/* Candidate details */}
            <div className="min-w-0 space-y-3">
                <h1 className="text-[26px] font-bold leading-tight text-white">
                    {profile.role}
                </h1>

                <p className="text-base font-semibold text-white">
                    {profile.name}
                </p>

                {heading && (
                    <h2 className="text-sm font-bold uppercase tracking-wide text-[#C4D8F0]">
                        {heading}
                    </h2>
                )}
            </div>
        </div>
    );
}




function PageFooter({
    profile,
    pageNumber,
}: {
    profile: Template2Profile;
    pageNumber: number;
}) {
    return (
        <footer className="mt-auto border-t border-[#D6E0EE] pt-3 text-right text-[9px] font-bold uppercase tracking-wider text-[#617493]">
            OMNIREACH <span className="mx-1">|</span>
            {profile.name} <span className="mx-1">|</span>
            {String(pageNumber).padStart(2, "0")}
        </footer>
    );
}

export function ProfileTemplate2({
    profile,
}: ProfileTemplate2Props) {
    const data = profile.template_data;

    return (
        <div className="mx-auto flex w-full flex-col items-center gap-8 py-6 print:gap-0 print:py-0">

            {/* PAGE 1 */}
            <article className="flex min-h-[1123px] w-full max-w-[1000px] rounded-lg flex-col overflow-hidden border border-[#D6E0EE] bg-white shadow-xl print:min-h-0 print:max-w-none print:border-0 print:shadow-none">
                <div className="grid flex-1 grid-cols-1 md:grid-cols-[27%_73%]">

                    {/* Sidebar */}
                    <aside className="bg-[#0B1F46] px-7 py-8 text-white sm:px-8 md:px-6">
                        <div className="mb-9 flex justify-center">
                            <img
                                src="/images/omnireach-logo.webp"
                                alt="OmniReach"
                                className="h-auto w-full max-w-[135px] object-contain"
                            />
                        </div>

                        <header className="mb-8">
                            <h1 className="text-[23px] font-bold uppercase leading-tight tracking-wide">
                                {profile.name}
                            </h1>

                            <p className="mt-3 text-[12px] font-semibold leading-relaxed text-[#C4D8F0]">
                                {profile.role}
                            </p>
                        </header>

                        <section className="border-t border-white/30 pt-5">
                            <h2 className="text-[10px] font-bold uppercase tracking-wide text-[#B9D8F2]">
                                Total Experience
                            </h2>

                            <p className="mt-2 text-[22px] font-bold">
                                {data.total_experience}{" "}
                                {data.total_experience === 1
                                    ? "Year"
                                    : "Years"}
                            </p>
                        </section>

                        <SidebarSection title="Location">
                            <p className="text-[12px] leading-relaxed text-white">
                                {profile.place}
                            </p>
                        </SidebarSection>

                        <SidebarSection title="Email ID">
                            <p className="break-all text-[11px] leading-relaxed text-white">
                                {data.email}
                            </p>
                        </SidebarSection>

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

                        <SidebarSection title="Skill Summary" separated>
                            <BulletList items={data.skill_summary} />
                        </SidebarSection>
                    </aside>

                    {/* Main content */}
                    <main className="min-w-0 space-y-5 bg-slate-50 px-6 py-8 sm:px-8 md:px-7 md:py-10">

                        <header className="pb-3">
                            <h1 className="text-[23px] font-bold leading-tight text-[#0B1F46] sm:text-[26px]">
                                {profile.role}
                            </h1>

                            <p className="mt-3 text-[12px] leading-relaxed tracking-wide text-[#617493]">
                                {data.professional_subtitle}
                            </p>
                        </header>

                        <SectionCard title="Professional Summary">
                            <p className="whitespace-pre-line text-justify text-[12px] leading-[1.6] text-[#14284B]">
                                {data.professional_summary}
                            </p>
                        </SectionCard>

                        <SectionCard
                            title="Recent Experience & Roles, Responsibilities"
                            accent="purple"
                        >
                            <div className="space-y-4">
                                {data.recent_experience.map(
                                    (experience, index) => (
                                        <div
                                            key={`${experience.company}-${index}`}
                                        >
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
                                    )
                                )}
                            </div>
                        </SectionCard>

                        <SectionCard title="Current Project Experience">
                            <div className="space-y-5">
                                {data.current_project_experience.map(
                                    (project, index) => (
                                        <div
                                            key={`${project.company}-${project.project_title}-${index}`}
                                        >
                                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                                                <h3 className="text-[12px] font-bold leading-relaxed text-[#0B1F46]">
                                                    {project.company} |{" "}
                                                    {project.project_title}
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
                                    )
                                )}
                            </div>
                        </SectionCard>

                        <PageFooter
                            profile={profile}
                            pageNumber={1}
                        />
                    </main>
                </div>
            </article>

            {/* PAGE 2: CONTINUATION */}
            {(data.previous_work_experience.length > 0 ||
                data.core_technical_strengths.length > 0) && (
                    <article className="flex min-h-[1123px] w-full max-w-[1000px] rounded-lg flex-col overflow-hidden border border-[#D6E0EE] bg-slate-50 shadow-xl print:break-before-page print:min-h-0 print:max-w-none print:border-0 print:shadow-none">

                        {/* Continuation header */}

                        <header className="border-b-[5px] border-[#00B8E4] bg-[#0B1F46] px-8 py-7">
                            <CandidateIdentity
                                profile={profile}
                                heading="Previous Work Experience"
                            />
                        </header>


                        {/* Continuation content */}
                        <main className="flex flex-1 flex-col gap-5 px-8 py-8">


                            {data.previous_work_experience.map((experience, index) => (
                                <SectionCard
                                    key={`${experience.company}-${experience.project_title}-${index}`}
                                    title={`${String(index + 1).padStart(2, "0")}. ${experience.company} | ${experience.project_title}`}
                                    accent={index % 2 === 0 ? "purple" : "cyan"}
                                >
                                    <p className="text-[11px] font-semibold text-[#42688E]">
                                        Role: {experience.role}
                                    </p>

                                    {experience.technologies.length > 0 && (
                                        <p className="mt-2 text-[10px] leading-relaxed text-[#617493]">
                                            {experience.technologies.join(", ")}
                                        </p>
                                    )}

                                    <div className="mt-3">
                                        <BulletList items={experience.responsibilities} />
                                    </div>
                                </SectionCard>
                            ))}


                            {data.core_technical_strengths.length > 0 && (
                                <SectionCard
                                    title="Core Technical Strengths"
                                    accent="purple"
                                >
                                    <BulletList
                                        items={data.core_technical_strengths}
                                    />
                                </SectionCard>
                            )}

                            <PageFooter
                                profile={profile}
                                pageNumber={2}
                            />
                        </main>
                    </article>
                )}
        </div>
    );
}
