
import type { Template1Profile } from "@/types/profile";

interface ProfileTemplate1Props {
    profile: Template1Profile;
}

export function ProfileTemplate1({ profile }: ProfileTemplate1Props) {
    const data = profile.template_data;

    return (
        <div className="overflow-hidden rounded-xl border border-zinc-200 shadow-sm">
            <article className="mx-auto w-full bg-white p-6 text-black sm:p-10">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-[22%_56%_22%] md:gap-0">
                    {/* Left column */}
                    <section className="md:pr-5">
                        <h1 className="text-xl font-bold uppercase tracking-wide text-[#41658B]">
                            {profile.name}
                        </h1>

                        <p className="mt-2 text-sm font-bold">{profile.role}</p>
                        <p className="mt-1 text-sm">{profile.place}</p>

                        <div className="mt-5">
                            <h2 className="text-base font-bold text-[#41658B]">
                                Competencies & Industry Knowledge
                            </h2>
                            <ul className="mt-2 space-y-1 text-sm">
                                {data.industry_knowledge.map((item, index) => (
                                    <li key={`${item}-${index}`}>{item}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="mt-5">
                            <h2 className="text-base font-bold text-[#41658B]">
                                Languages
                            </h2>
                            <ul className="mt-2 space-y-1 text-sm">
                                {data.languages.map((language, index) => (
                                    <li key={`${language}-${index}`}>{language}</li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Middle column */}
                    <section className="md:px-5">
                        <h2 className="text-base font-bold text-[#41658B]">
                            Current Role and Responsibilities
                        </h2>

                        <p className="mt-2 whitespace-pre-line text-sm leading-[1.4]">
                            {data.current_role_responsibilities}
                        </p>

                        <div className="mt-4">
                            <h2 className="text-base font-bold text-[#41658B]">
                                Summary of Experience
                            </h2>
                            <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-[1.4]">
                                {data.experience_summary.map((item, index) => (
                                    <li key={`${item}-${index}`}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    {/* Right column */}
                    <section className="md:pl-5">
                        <h2 className="text-base font-bold text-[#41658B]">
                            Technology Skills
                        </h2>
                        <ul className="mt-2 list-disc space-y-1 pl-4 text-sm">
                            {data.technology_skills.map((skill, index) => (
                                <li key={`${skill}-${index}`}>{skill}</li>
                            ))}
                        </ul>
                    </section>
                </div>

                {/* Full-width summary */}
                <section className="mt-7 bg-[#E7E7E7] p-3">
                    <h2 className="text-base font-bold text-[#41658B]">
                        Summary
                    </h2>
                    <p className="mt-2 whitespace-pre-line text-sm leading-[1.4]">
                        {data.summary}
                    </p>
                </section>
            </article>
        </div>
    );
}
