
import {
    Document,
    Image,
    Page,
    StyleSheet,
    Text,
    View,
    Font,
} from "@react-pdf/renderer";

import type {
    Template2Profile,
    RecentExperienceItem,
    CurrentProjectExperience,
    PreviousWorkExperience,
} from "@/types/profile";

const NAVY = "#0B1F46";
const CYAN = "#00B8E4";
const PURPLE = "#6425F5";
const TEXT = "#14213D";
const MUTED = "#64748B";
const BORDER = "#D8E1EF";

const LOGO_PATH = "/images/omnireach-logo.png";

Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
    page: {
        fontFamily: "Helvetica",
        fontSize: 9,
        color: TEXT,
        backgroundColor: "#FFFFFF",
        paddingBottom: 38,
    },

    firstPage: {
        flexDirection: "row",
        flexGrow: 1,
    },

    sidebar: {
        width: "27%",
        backgroundColor: NAVY,
        paddingTop: 20,
        paddingHorizontal: 17,
        paddingBottom: 30,
        color: "#FFFFFF",
    },

    sidebarLogo: {
        width: 90,
        height: 65,
        objectFit: "contain",
        alignSelf: "center",
        marginBottom: 18,
    },

    candidateName: {
        fontSize: 14,
        fontWeight: "bold",
        lineHeight: 1.35,
        color: "#FFFFFF",
        marginBottom: 7,
        textTransform: "uppercase",
    },

    candidateRole: {
        fontSize: 8.5,
        fontWeight: "bold",
        color: "#C5D9F3",
        lineHeight: 1.4,
    },

    sidebarDivider: {
        borderTopWidth: 0.7,
        borderTopColor: "#54709A",
        marginTop: 24,
        marginBottom: 15,
    },

    sidebarSection: {
        marginBottom: 17,
    },

    sidebarSectionSeparated: {
        borderTopWidth: 0.7,
        borderTopColor: "#54709A",
        paddingTop: 15,
        marginTop: 5,
    },

    sidebarHeading: {
        fontSize: 8,
        fontWeight: "bold",
        color: "#C5D9F3",
        marginBottom: 8,
        letterSpacing: 0.3,
    },

    sidebarValue: {
        fontSize: 8.5,
        lineHeight: 1.5,
        color: "#FFFFFF",
    },

    experienceValue: {
        fontSize: 17,
        fontWeight: "bold",
        color: "#FFFFFF",
    },

    sidebarBullet: {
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
        fontSize: 8,
        lineHeight: 1.35,
        color: "#FFFFFF",
    },

    educationItem: {
        marginBottom: 7,
    },

    mainContent: {
        width: "73%",
        paddingTop: 37,
        paddingHorizontal: 20,
        paddingBottom: 28,
    },

    professionalTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: NAVY,
        lineHeight: 1.3,
        marginBottom: 7,
    },

    professionalSubtitle: {
        fontSize: 8.5,
        color: MUTED,
        lineHeight: 1.5,
        marginBottom: 18,
    },

    sectionCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 0.8,
        borderColor: BORDER,
        borderRadius: 8,
        padding: 11,
        marginBottom: 11,
    },

    cyanAccent: {
        borderLeftWidth: 3,
        borderLeftColor: CYAN,
    },

    purpleAccent: {
        borderLeftWidth: 3,
        borderLeftColor: PURPLE,
    },

    sectionHeading: {
        fontSize: 9.5,
        fontWeight: "bold",
        color: NAVY,
        marginBottom: 9,
        lineHeight: 1.35,
    },

    paragraph: {
        fontSize: 8,
        lineHeight: 1.5,
        color: TEXT,
    },

    bulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        marginBottom: 4,
    },

    bullet: {
        width: 9,
        fontSize: 8.5,
        lineHeight: 1.35,
        color: TEXT,
    },

    bulletText: {
        flex: 1,
        fontSize: 8,
        lineHeight: 1.4,
        color: TEXT,
    },

    experienceItem: {
        marginBottom: 8,
    },

    experienceHeading: {
        fontSize: 8.3,
        fontWeight: "bold",
        color: NAVY,
        lineHeight: 1.4,
        marginBottom: 5,
    },

    continuationHeader: {
        backgroundColor: NAVY,
        paddingHorizontal: 30,
        paddingTop: 14,
        paddingBottom: 14,
        flexDirection: "row",
        alignItems: "center",
        borderBottomWidth: 3,
        borderBottomColor: CYAN,
    },

    continuationLogo: {
        width: 75,
        height: 55,
        objectFit: "contain",
        marginRight: 20,
    },

    continuationIdentity: {
        flex: 1,
    },

    continuationName: {
        fontSize: 13,
        fontWeight: "bold",
        color: "#FFFFFF",
        marginBottom: 4,
    },

    continuationRole: {
        fontSize: 8,
        color: "#C5D9F3",
    },

    continuationContent: {
        paddingHorizontal: 30,
        paddingTop: 22,
        paddingBottom: 28,
    },

    experienceCard: {
        backgroundColor: "#FFFFFF",
        borderWidth: 0.8,
        borderColor: BORDER,
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
    },

    numberedHeading: {
        fontSize: 8.5,
        fontWeight: "bold",
        color: NAVY,
        lineHeight: 1.4,
        marginBottom: 8,
    },

    roleText: {
        fontSize: 8,
        fontWeight: "bold",
        color: TEXT,
        marginBottom: 6,
    },

    technologies: {
        fontSize: 7.7,
        color: MUTED,
        lineHeight: 1.4,
        marginBottom: 8,
    },

    footer: {
        position: "absolute",
        bottom: 14,
        right: 28,
        fontSize: 7,
        color: MUTED,
    },
});

type PdfBlock =
    | {
        type: "summary";
        title: string;
        text: string;
        height: number;
    }
    | {
        type: "recent";
        item: RecentExperienceItem;
        height: number;
    }
    | {
        type: "current";
        item: CurrentProjectExperience;
        height: number;
    }
    | {
        type: "previous";
        item: PreviousWorkExperience;
        index: number;
        height: number;
    }
    | {
        type: "strengths";
        items: string[];
        height: number;
    };

function estimateTextHeight(text: string, charactersPerLine: number) {
    return Math.max(1, Math.ceil(text.length / charactersPerLine)) * 11;
}

function paginateBlocks(
    blocks: PdfBlock[],
    firstPageCapacity: number,
    continuationCapacity: number
) {
    const pages: PdfBlock[][] = [];
    let currentPage: PdfBlock[] = [];
    let currentHeight = 0;
    let capacity = firstPageCapacity;

    for (const block of blocks) {
        if (
            currentPage.length > 0 &&
            currentHeight + block.height > capacity
        ) {
            pages.push(currentPage);
            currentPage = [];
            currentHeight = 0;
            capacity = continuationCapacity;
        }

        currentPage.push(block);
        currentHeight += block.height;
    }

    if (currentPage.length > 0) {
        pages.push(currentPage);
    }

    return pages.length > 0 ? pages : [[]];
}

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
                <View key={`${index}-${item}`} style={styles.sidebarBullet}>
                    <Text style={styles.sidebarBulletDot}>•</Text>
                    <Text style={styles.sidebarBulletText}>{item}</Text>
                </View>
            ))}
        </View>
    );
}

function Sidebar({ profile }: { profile: Template2Profile }) {
    const data = profile.template_data;

    return (
        <View style={styles.sidebar}>
            <Image src={LOGO_PATH} style={styles.sidebarLogo} />

            <Text style={styles.candidateName}>{profile.name}</Text>
            <Text style={styles.candidateRole}>{profile.role}</Text>

            <View style={styles.sidebarDivider} />

            <View style={styles.sidebarSection}>
                <Text style={styles.sidebarHeading}>TOTAL EXPERIENCE</Text>
                <Text style={styles.experienceValue}>
                    {data.total_experience}+ Years
                </Text>
            </View>

            <View style={styles.sidebarSection}>
                <Text style={styles.sidebarHeading}>LOCATION</Text>
                <Text style={styles.sidebarValue}>{profile.place}</Text>
            </View>

            <View style={styles.sidebarSection}>
                <Text style={styles.sidebarHeading}>EMAIL ID</Text>
                <Text style={styles.sidebarValue}>{data.email}</Text>
            </View>

            <View style={styles.sidebarSection}>
                <Text style={styles.sidebarHeading}>
                    EDUCATION & LANGUAGES
                </Text>

                {data.education.map((item, index) => (
                    <View
                        key={`education-${index}`}
                        style={styles.educationItem}
                    >
                        <Text style={styles.sidebarValue}>
                            • {item.degree}, {item.institute}
                        </Text>
                    </View>
                ))}

                {data.languages.length > 0 && (
                    <Text style={styles.sidebarValue}>
                        • {data.languages.join(" | ")}
                    </Text>
                )}
            </View>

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

function renderBlock(block: PdfBlock) {
    switch (block.type) {
        case "summary":
            return (
                <View key="professional-summary" style={[styles.sectionCard, styles.cyanAccent]}>
                    <Text style={styles.sectionHeading}>{block.title}</Text>
                    <Text style={styles.paragraph}>{block.text}</Text>
                </View>
            );

        case "recent":
            return (
                <View
                    key={`recent-${block.item.company}-${block.item.role}`}
                    style={[styles.sectionCard, styles.purpleAccent]}
                    wrap={false}
                >
                    <Text style={styles.sectionHeading}>
                        RECENT EXPERIENCE & ROLES, RESPONSIBILITIES
                    </Text>

                    <Text style={styles.experienceHeading}>
                        {block.item.company} | {block.item.role}
                    </Text>

                    <BulletList items={block.item.description} />
                </View>
            );

        case "current":
            return (
                <View
                    key={`current-${block.item.company}-${block.item.project_title}`}
                    style={[styles.sectionCard, styles.cyanAccent]}
                    wrap={false}
                >
                    <Text style={styles.sectionHeading}>
                        CURRENT PROJECT EXPERIENCE
                    </Text>

                    <Text style={styles.experienceHeading}>
                        {block.item.company} | {block.item.project_title}
                        {block.item.date_range
                            ? ` | ${block.item.date_range}`
                            : ""}
                    </Text>

                    <BulletList items={block.item.responsibilities} />
                </View>
            );

        case "previous":
            return (
                <View
                    key={`previous-${block.index}`}
                    style={styles.experienceCard}
                    wrap={false}
                >
                    <Text style={styles.numberedHeading}>
                        {String(block.index + 1).padStart(2, "0")}{" "}
                        {block.item.company.toUpperCase()} |{" "}
                        {block.item.project_title.toUpperCase()}
                    </Text>

                    <Text style={styles.roleText}>
                        Role: {block.item.role}
                    </Text>

                    <Text style={styles.technologies}>
                        {block.item.technologies.join(", ")}
                    </Text>

                    <BulletList items={block.item.responsibilities} />
                </View>
            );

        case "strengths":
            return (
                <View
                    key="core-technical-strengths"
                    style={[styles.sectionCard, styles.purpleAccent]}
                >
                    <Text style={styles.sectionHeading}>
                        CORE TECHNICAL STRENGTHS
                    </Text>

                    <BulletList items={block.items} />
                </View>
            );
    }
}

function createBlocks(profile: Template2Profile): PdfBlock[] {
    const data = profile.template_data;

    const blocks: PdfBlock[] = [
        {
            type: "summary",
            title: "PROFESSIONAL SUMMARY",
            text: data.professional_summary,
            height:
                42 +
                estimateTextHeight(data.professional_summary, 75),
        },
    ];

    data.recent_experience.forEach((item) => {
        const text = item.description.join(" ");

        blocks.push({
            type: "recent",
            item,
            height:
                55 +
                estimateTextHeight(text, 75),
        });
    });

    data.current_project_experience.forEach((item) => {
        const text = item.responsibilities.join(" ");

        blocks.push({
            type: "current",
            item,
            height:
                65 +
                estimateTextHeight(text, 75),
        });
    });

    data.previous_work_experience.forEach((item, index) => {
        const text = [
            item.role,
            item.technologies.join(", "),
            ...item.responsibilities,
        ].join(" ");

        blocks.push({
            type: "previous",
            item,
            index,
            height:
                65 +
                estimateTextHeight(text, 95),
        });
    });

    if (data.core_technical_strengths.length > 0) {
        const text = data.core_technical_strengths.join(" ");

        blocks.push({
            type: "strengths",
            items: data.core_technical_strengths,
            height:
                45 +
                estimateTextHeight(text, 95),
        });
    }

    return blocks;
}

export default function ProfilePdfTemplate2({
    profile,
}: {
    profile: Template2Profile;
}) {
    const data = profile.template_data;

    const professionalBlocks = createBlocks(profile);

    const pages = paginateBlocks(
        professionalBlocks,
        570,
        660
    );

    return (
        <Document>
            {pages.map((blocks, pageIndex) => {
                if (pageIndex === 0) {
                    return (
                        <Page
                            key="first-page"
                            size="A4"
                            style={styles.page}
                        >
                            <View style={styles.firstPage}>
                                <Sidebar profile={profile} />

                                <View style={styles.mainContent}>
                                    <Text style={styles.professionalTitle}>
                                        {profile.role}
                                    </Text>

                                    <Text style={styles.professionalSubtitle}>
                                        {data.professional_subtitle}
                                    </Text>

                                    {blocks.map(renderBlock)}
                                </View>
                            </View>

                            <Text style={styles.footer}>
                                OMNIREACH | {profile.name.toUpperCase()} | 01
                            </Text>
                        </Page>
                    );
                }

                return (
                    <Page
                        key={`continuation-${pageIndex}`}
                        size="A4"
                        style={styles.page}
                    >
                        <View style={styles.continuationHeader}>
                            <Image
                                src={LOGO_PATH}
                                style={styles.continuationLogo}
                            />

                            <View style={styles.continuationIdentity}>
                                <Text style={styles.continuationName}>
                                    {profile.name}
                                </Text>

                                <Text style={styles.continuationRole}>
                                    {profile.role}
                                </Text>
                            </View>
                        </View>

                        <View style={styles.continuationContent}>
                            {blocks.map(renderBlock)}
                        </View>

                        <Text style={styles.footer}>
                            OMNIREACH | {profile.name.toUpperCase()} |{" "}
                            {String(pageIndex + 1).padStart(2, "0")}
                        </Text>
                    </Page>
                );
            })}
        </Document>
    );
}
