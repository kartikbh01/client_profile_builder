
import path from "node:path";

import {
    Document,
    Image,
    Page,
    StyleSheet,
    Text,
    View,
    Font,
} from "@react-pdf/renderer";

import type { Template2Profile } from "@/types/profile";

/* -------------------------------------------------------------------------- */
/* Theme                                                                      */
/* -------------------------------------------------------------------------- */

const NAVY = "#0B1F46";
const CYAN = "#00B8E4";
const PURPLE = "#6425F5";
const TEXT = "#14284B";
const MUTED = "#617493";
const LIGHT_BLUE = "#C4D8F0";
const SIDEBAR_HEADING = "#B9D8F2";
const BORDER = "#D6E0EE";
const PAGE_BACKGROUND = "#F8FAFC";

const LOGO_PATH = "public/images/omnireach-logo.png"

Font.registerHyphenationCallback((word) => [word]);

/* -------------------------------------------------------------------------- */
/* Styles                                                                     */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
    /* Page 1 */
    page: {
        fontFamily: "Helvetica",
        fontSize: 9,
        color: TEXT,
        backgroundColor: "#FFFFFF",
        padding: 0,
    },

    firstPageLayout: {
        flexDirection: "row",
        flexGrow: 1,
        minHeight: "100%",
    },

    sidebar: {
        width: "27%",
        backgroundColor: NAVY,
        paddingTop: 24,
        paddingHorizontal: 16,
        paddingBottom: 30,
        color: "#FFFFFF",
    },

    sidebarLogo: {
        width: 100,
        height: 82,
        objectFit: "contain",
        alignSelf: "center",
        marginBottom: 20,
    },

    candidateName: {
        fontSize: 13,
        fontWeight: "bold",
        lineHeight: 1.35,
        color: "#FFFFFF",
        marginBottom: 6,
        textTransform: "uppercase",
    },

    candidateRole: {
        fontSize: 8,
        fontWeight: "bold",
        color: LIGHT_BLUE,
        lineHeight: 1.4,
    },

    sidebarDivider: {
        borderTopWidth: 0.7,
        borderTopColor: "#54709A",
        marginTop: 22,
        marginBottom: 15,
    },

    sidebarSection: {
        marginBottom: 16,
    },

    sidebarSectionSeparated: {
        borderTopWidth: 0.7,
        borderTopColor: "#54709A",
        paddingTop: 14,
        marginTop: 4,
    },

    sidebarHeading: {
        fontSize: 7.5,
        fontWeight: "bold",
        color: SIDEBAR_HEADING,
        marginBottom: 7,
        letterSpacing: 0.35,
    },

    sidebarValue: {
        fontSize: 8,
        lineHeight: 1.5,
        color: "#FFFFFF",
    },

    experienceValue: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#FFFFFF",
    },

    educationItem: {
        marginBottom: 7,
    },

    educationDegree: {
        fontSize: 8,
        fontWeight: "bold",
        lineHeight: 1.4,
        color: "#FFFFFF",
    },

    educationInstitute: {
        fontSize: 7.5,
        lineHeight: 1.4,
        color: LIGHT_BLUE,
        paddingLeft: 8,
        marginTop: 2,
    },

    sidebarBulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 5,
    },

    sidebarBulletDot: {
        width: 8,
        fontSize: 8,
        color: "#FFFFFF",
    },

    sidebarBulletText: {
        flex: 1,
        fontSize: 7.7,
        lineHeight: 1.35,
        color: "#FFFFFF",
    },

    /* Page 1 main content */
    mainContent: {
        width: "73%",
        backgroundColor: PAGE_BACKGROUND,
        paddingTop: 29,
        paddingHorizontal: 17,
        paddingBottom: 38,
    },

    professionalTitle: {
        fontSize: 17,
        fontWeight: "bold",
        color: NAVY,
        lineHeight: 1.25,
        marginBottom: 6,
    },

    professionalSubtitle: {
        fontSize: 7.5,
        color: MUTED,
        lineHeight: 1.5,
        marginBottom: 17,
    },

    sectionCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 0.7,
        borderColor: BORDER,
        borderRadius: 5,
        paddingVertical: 10,
        paddingHorizontal: 12,
        marginBottom: 10,
    },

    cyanAccent: {
        borderLeftWidth: 3.5,
        borderLeftColor: CYAN,
    },

    purpleAccent: {
        borderLeftWidth: 3.5,
        borderLeftColor: PURPLE,
    },

    sectionHeading: {
        fontSize: 8.5,
        fontWeight: "bold",
        color: NAVY,
        marginBottom: 8,
        lineHeight: 1.35,
    },

    paragraph: {
        fontSize: 7.5,
        lineHeight: 1.5,
        color: TEXT,
        textAlign: "justify",
    },

    experienceItem: {
        marginBottom: 9,
    },

    experienceHeading: {
        fontSize: 7.8,
        fontWeight: "bold",
        color: NAVY,
        lineHeight: 1.4,
        marginBottom: 4,
    },

    bullet: {
        width: 8,
        fontSize: 7.5,
        lineHeight: 1.4,
        color: TEXT,
    },

    currentProjectHeading: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 5,
    },

    currentProjectTitle: {
        flex: 1,
        fontSize: 7.8,
        fontWeight: "bold",
        lineHeight: 1.4,
        color: NAVY,
    },

    currentProjectDate: {
        fontSize: 6.8,
        color: MUTED,
        marginLeft: 8,
    },

    /* Page 2 and continuation pages */
    continuationPage: {
        backgroundColor: PAGE_BACKGROUND,
        paddingTop: 0,
        paddingBottom: 34,
    },

    continuationHeader: {
        height: 88,
        backgroundColor: NAVY,
        paddingHorizontal: 25,
        paddingVertical: 8,
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 3,
        borderBottomColor: CYAN,
    },

    continuationLogo: {
        width: 82,
        height: 72,
        objectFit: "contain",
        marginRight: 20,
    },

    continuationIdentity: {
        flex: 1,
    },

    continuationRole: {
        fontSize: 13,
        fontWeight: "bold",
        color: "#FFFFFF",
        marginBottom: 5,
    },

    continuationName: {
        fontSize: 9,
        fontWeight: "bold",
        color: "#FFFFFF",
        marginBottom: 6,
    },

    continuationHeading: {
        fontSize: 8,
        fontWeight: "bold",
        color: LIGHT_BLUE,
        letterSpacing: 0.3,
    },

    continuationContent: {
        paddingHorizontal: 16,
        paddingTop: 12,
        paddingBottom: 12,
    },

    experienceCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 0.7,
        borderColor: BORDER,
        borderRadius: 5,
        paddingVertical: 8,
        paddingHorizontal: 10,
        marginBottom: 7,
    },

    numberedHeading: {
        fontSize: 8,
        fontWeight: "bold",
        color: NAVY,
        lineHeight: 1.3,
        marginBottom: 5,
    },

    roleText: {
        fontSize: 7.3,
        color: "#42688E",
        lineHeight: 1.3,
        marginBottom: 4,
    },

    technologies: {
        fontSize: 6.8,
        color: MUTED,
        lineHeight: 1.3,
        marginBottom: 5,
    },

    bulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 2,
    },

    bulletText: {
        flex: 1,
        fontSize: 7.2,
        lineHeight: 1.3,
        color: TEXT,
    },

    footer: {
        position: "absolute",
        bottom: 14,
        right: 18,
        fontSize: 6.5,
        fontWeight: "bold",
        color: MUTED,
    },
});

/* -------------------------------------------------------------------------- */
/* Reusable content components                                                */
/* -------------------------------------------------------------------------- */

function BulletList({ items }: { items: string[] }) {
    return (
        <View>
            {items.map((item, index) => (
                <View key={`${index}-${item}`} style={styles.bulletRow}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>{item}</Text>
                </View>
            ))}
        </View>
    );
}

function SidebarBulletList({ items }: { items: string[] }) {
    return (
        <View>
            {items.map((item, index) => (
                <View
                    key={`${index}-${item}`}
                    style={styles.sidebarBulletRow}
                >
                    <Text style={styles.sidebarBulletDot}>•</Text>
                    <Text style={styles.sidebarBulletText}>{item}</Text>
                </View>
            ))}
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/* Page 1 sidebar                                                             */
/* -------------------------------------------------------------------------- */

function Sidebar({ profile }: { profile: Template2Profile }) {
    const data = profile.template_data;

    return (
        <View style={styles.sidebar}>
            <Image src={LOGO_PATH} style={styles.sidebarLogo} />

            <Text style={styles.candidateName}>
                {profile.name.toUpperCase()}
            </Text>

            <Text style={styles.candidateRole}>
                {profile.role}
            </Text>

            <View style={styles.sidebarDivider} />

            {/* Total experience */}
            <View style={styles.sidebarSection}>
                <Text style={styles.sidebarHeading}>
                    TOTAL EXPERIENCE
                </Text>

                <Text style={styles.experienceValue}>
                    {data.total_experience}{" "}
                    {data.total_experience === 1 ? "Year" : "Years"}
                </Text>
            </View>

            {/* Location */}
            <View style={styles.sidebarSection}>
                <Text style={styles.sidebarHeading}>LOCATION</Text>
                <Text style={styles.sidebarValue}>{profile.place}</Text>
            </View>

            {/* Email */}
            <View style={styles.sidebarSection}>
                <Text style={styles.sidebarHeading}>EMAIL ID</Text>
                <Text style={styles.sidebarValue}>{data.email}</Text>
            </View>

            {/* Education */}
            <View style={styles.sidebarSection}>
                <Text style={styles.sidebarHeading}>
                    EDUCATION & LANGUAGES
                </Text>

                {data.education.map((item, index) => (
                    <View
                        key={`education-${index}`}
                        style={styles.educationItem}
                    >
                        <Text style={styles.educationDegree}>
                            • {item.degree}
                        </Text>

                        <Text style={styles.educationInstitute}>
                            {item.institute}
                        </Text>
                    </View>
                ))}

                {/* Languages */}
                {data.languages.length > 0 && (
                    <View style={{ marginTop: 5 }}>
                        <Text
                            style={[
                                styles.sidebarHeading,
                                { marginBottom: 5 },
                            ]}
                        >
                            LANGUAGES
                        </Text>

                        <Text style={styles.sidebarValue}>
                            {data.languages.join(" | ")}
                        </Text>
                    </View>
                )}
            </View>

            {/* Skill summary */}
            <View
                style={[
                    styles.sidebarSection,
                    styles.sidebarSectionSeparated,
                ]}
            >
                <Text style={styles.sidebarHeading}>SKILL SUMMARY</Text>

                <SidebarBulletList items={data.skill_summary} />
            </View>
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/* Page 1 main content                                                        */
/* -------------------------------------------------------------------------- */

function ProfessionalSummary({
    profile,
}: {
    profile: Template2Profile;
}) {
    return (
        <View
            style={[styles.sectionCard, styles.cyanAccent]}
            wrap={false}
        >
            <Text style={styles.sectionHeading}>
                PROFESSIONAL SUMMARY
            </Text>

            <Text style={styles.paragraph}>
                {profile.template_data.professional_summary}
            </Text>
        </View>
    );
}

function RecentExperience({
    profile,
}: {
    profile: Template2Profile;
}) {
    const experiences = profile.template_data.recent_experience;

    return (
        <View
            style={[styles.sectionCard, styles.purpleAccent]}
        >
            <Text style={styles.sectionHeading}>
                RECENT EXPERIENCE & ROLES, RESPONSIBILITIES
            </Text>

            {experiences.map((experience, index) => (
                <View
                    key={`${experience.company}-${index}`}
                    style={styles.experienceItem}
                    wrap={false}
                >
                    <Text style={styles.experienceHeading}>
                        {experience.company} | {experience.role}
                    </Text>

                    <BulletList items={experience.description} />
                </View>
            ))}
        </View>
    );
}

function CurrentProjectExperience({
    profile,
}: {
    profile: Template2Profile;
}) {
    const projects = profile.template_data.current_project_experience;

    return (
        <View
            style={[styles.sectionCard, styles.cyanAccent]}
        >
            <Text style={styles.sectionHeading}>
                CURRENT PROJECT EXPERIENCE
            </Text>

            {projects.map((project, index) => (
                <View
                    key={`${project.company}-${project.project_title}-${index}`}
                    style={styles.experienceItem}
                    wrap={false}
                >
                    <View style={styles.currentProjectHeading}>
                        <Text style={styles.currentProjectTitle}>
                            {project.company} | {project.project_title}
                        </Text>

                        {project.date_range && (
                            <Text style={styles.currentProjectDate}>
                                {project.date_range}
                            </Text>
                        )}
                    </View>

                    <BulletList items={project.responsibilities} />
                </View>
            ))}
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/* Page 2 continuation header                                                */
/* -------------------------------------------------------------------------- */

function ContinuationHeader({
    profile,
}: {
    profile: Template2Profile;
}) {
    return (
        <View style={styles.continuationHeader} fixed>
            <Image
                src={LOGO_PATH}
                style={styles.continuationLogo}
            />

            <View style={styles.continuationIdentity}>
                <Text style={styles.continuationRole}>
                    {profile.role}
                </Text>

                <Text style={styles.continuationName}>
                    {profile.name}
                </Text>

                <Text style={styles.continuationHeading}>
                    PREVIOUS WORK EXPERIENCE
                </Text>
            </View>
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/* Previous work experience                                                   */
/* -------------------------------------------------------------------------- */

function PreviousWorkExperience({
    profile,
}: {
    profile: Template2Profile;
}) {
    const experiences = profile.template_data.previous_work_experience;

    return (
        <View>
            {experiences.map((experience, index) => (
                <View
                    key={`${experience.company}-${experience.project_title}-${index}`}
                    style={[
                        styles.experienceCard,
                        index % 2 === 0
                            ? styles.purpleAccent
                            : styles.cyanAccent,
                    ]}
                    wrap={false}
                >
                    <Text style={styles.numberedHeading}>
                        {String(index + 1).padStart(2, "0")}.{" "}
                        {experience.company.toUpperCase()} |{" "}
                        {experience.project_title.toUpperCase()}
                    </Text>

                    <Text style={styles.roleText}>
                        Role: {experience.role}
                    </Text>

                    {experience.technologies.length > 0 && (
                        <Text style={styles.technologies}>
                            {experience.technologies.join(", ")}
                        </Text>
                    )}

                    <BulletList
                        items={experience.responsibilities}
                    />
                </View>
            ))}
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/* Core technical strengths                                                   */
/* -------------------------------------------------------------------------- */

function CoreTechnicalStrengths({
    profile,
}: {
    profile: Template2Profile;
}) {
    const strengths = profile.template_data.core_technical_strengths;

    if (strengths.length === 0) {
        return null;
    }

    return (
        <View
            style={[styles.experienceCard, styles.purpleAccent]}
            wrap={false}
        >
            <Text style={styles.sectionHeading}>
                CORE TECHNICAL STRENGTHS
            </Text>

            <BulletList items={strengths} />
        </View>
    );
}

/* -------------------------------------------------------------------------- */
/* Footer                                                                     */
/* -------------------------------------------------------------------------- */

function PageFooter({
    profile,
}: {
    profile: Template2Profile;
}) {
    return (
        <Text
            style={styles.footer}
            fixed
            render={({ pageNumber }) =>
                `OMNIREACH | ${profile.name.toUpperCase()} | ${String(pageNumber).padStart(2, "0")}`
            }
        />
    );
}

/* -------------------------------------------------------------------------- */
/* PDF document                                                               */
/* -------------------------------------------------------------------------- */

export default function ProfilePdfTemplate2({
    profile,
}: {
    profile: Template2Profile;
}) {
    return (
        <Document>
            {/* ============================================================ */}
            {/* PAGE 1: PROFILE SUMMARY                                      */}
            {/* ============================================================ */}

            <Page
                size="A4"
                style={styles.page}
                wrap={false}
            >
                <View style={styles.firstPageLayout}>
                    <Sidebar profile={profile} />

                    <View style={styles.mainContent}>
                        <Text style={styles.professionalTitle}>
                            {profile.role}
                        </Text>

                        <Text style={styles.professionalSubtitle}>
                            {profile.template_data.professional_subtitle}
                        </Text>

                        <ProfessionalSummary profile={profile} />

                        <RecentExperience profile={profile} />

                        <CurrentProjectExperience profile={profile} />
                    </View>
                </View>

                <PageFooter
                    profile={profile}
                />
            </Page>

            {/* ============================================================ */}
            {/* PAGE 2+: PREVIOUS WORK EXPERIENCE                            */}
            {/* ============================================================ */}

            <Page
                size="A4"
                style={styles.continuationPage}
            >
                <ContinuationHeader profile={profile} />

                <View style={styles.continuationContent}>
                    <PreviousWorkExperience profile={profile} />

                    <CoreTechnicalStrengths profile={profile} />
                </View>

                <PageFooter
                    profile={profile}
                />
            </Page>
        </Document>
    );
}
