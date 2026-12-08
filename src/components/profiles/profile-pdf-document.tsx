
import {
    Document,
    Page,
    StyleSheet,
    Text,
    View,
    Font,
} from "@react-pdf/renderer";

import type { Profile } from "@/types/profile";

const BLUE = "#42688E";
const TEXT = "#171717";
const SUMMARY_BACKGROUND = "#E5E5E5";

// Prevent automatic word hyphenation.
Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
    page: {
        paddingTop: 38,
        paddingBottom: 16,
        paddingLeft: 24,
        paddingRight: 30,
        fontFamily: "Helvetica",
        fontSize: 9.5,
        color: TEXT,
        backgroundColor: "#FFFFFF",
    },

    columns: {
        flexDirection: "row",
        alignItems: "flex-start",
        width: "100%",
        columnGap: 12,
    },

    leftColumn: {
        width: "21%",
        flexShrink: 0,
        alignItems: "flex-start",
    },

    middleColumn: {
        width: "58%",
        flexShrink: 0,
    },

    rightColumn: {
        width: "18%",
        flexShrink: 0,
    },

    // Left column: profile details
    name: {
        width: "100%",
        fontSize: 15,
        fontWeight: "bold",
        color: BLUE,
        textAlign: "left",
        marginBottom: 7,
    },

    role: {
        width: "100%",
        fontSize: 9,
        fontWeight: "bold",
        textAlign: "left",
        lineHeight: 1.4,
        marginBottom: 12,
    },

    place: {
        width: "100%",
        fontSize: 9.5,
        textAlign: "left",
        marginBottom: 17,
    },

    section: {
        marginBottom: 9,
    },

    sectionTitle: {
        fontSize: 11,
        fontWeight: "bold",
        color: BLUE,
        marginBottom: 7,
        lineHeight: 1.3,
    },

    leftSectionTitle: {
        width: "100%",
        fontSize: 10.5,
        textAlign: "left",
        lineHeight: 1.35,
        marginBottom: 8,
    },

    leftListItem: {
        width: "100%",
        fontSize: 9,
        lineHeight: 1.5,
        textAlign: "left",
        marginBottom: 2,
    },

    // Middle and right columns
    paragraph: {
        fontSize: 9.5,
        lineHeight: 1.4,
        textAlign: "left",
    },

    bulletList: {
        gap: 3,
    },

    bulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
    },

    bullet: {
        width: 9,
        fontSize: 10,
        lineHeight: 1.35,
    },

    bulletText: {
        flex: 1,
        fontSize: 9.5,
        lineHeight: 1.35,
    },

    // Full-width summary
    summary: {
        marginTop: 12,
        marginLeft: 25,
        marginRight: 22,
        paddingVertical: 9,
        paddingHorizontal: 10,
        backgroundColor: SUMMARY_BACKGROUND,
    },

    summaryTitle: {
        fontSize: 11,
        fontWeight: "bold",
        color: BLUE,
        marginBottom: 7,
    },
});

// Bullet list for experience and technology skills.
function BulletList({ items }: { items: string[] }) {
    return (
        <View style={styles.bulletList}>
            {items.map((item, index) => (
                <View key={`${index}-${item}`} style={styles.bulletRow}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>{item}</Text>
                </View>
            ))}
        </View>
    );
}

// Left-aligned list for industry knowledge and languages.
function LeftAlignedList({ items }: { items: string[] }) {
    return (
        <View style={{ width: "100%" }}>
            {items.map((item, index) => (
                <Text
                    key={`${index}-${item}`}
                    style={styles.leftListItem}
                >
                    {item}
                </Text>
            ))}
        </View>
    );
}

export default function ProfilePdfDocument({
    profile,
}: {
    profile: Profile;
}) {
    return (
        <Document>
            <Page
                size="A4"
                orientation="landscape"
                style={styles.page}
            >
                {/* Three-column content */}
                <View style={styles.columns}>

                    {/* Left column */}
                    <View style={styles.leftColumn}>
                        <Text style={styles.name}>
                            {profile.name.toUpperCase()}
                        </Text>

                        <Text style={styles.role}>
                            {profile.role}
                        </Text>

                        <Text style={styles.place}>
                            {profile.place}
                        </Text>

                        {/* Industry knowledge */}
                        <View style={[styles.section, { width: "100%" }]}>
                            <Text
                                style={[
                                    styles.sectionTitle,
                                    styles.leftSectionTitle,
                                ]}
                            >
                                Competences & Industry Knowledge:
                            </Text>

                            <LeftAlignedList
                                items={profile.industry_knowledge}
                            />
                        </View>

                        {/* Languages */}
                        <View
                            style={[
                                styles.section,
                                {
                                    width: "100%",
                                    marginTop: 8,
                                },
                            ]}
                        >
                            <Text
                                style={[
                                    styles.sectionTitle,
                                    styles.leftSectionTitle,
                                ]}
                            >
                                Languages:
                            </Text>

                            <LeftAlignedList
                                items={profile.languages}
                            />
                        </View>
                    </View>

                    {/* Middle column */}
                    <View style={styles.middleColumn}>
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>
                                Current Role and Responsibilities
                            </Text>

                            <Text style={styles.paragraph}>
                                {profile.current_role_responsibilities}
                            </Text>
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>
                                Summary of Experience
                            </Text>

                            <BulletList
                                items={profile.experience_summary}
                            />
                        </View>
                    </View>

                    {/* Right column */}
                    <View style={styles.rightColumn}>
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>
                                Technology Skills
                            </Text>

                            <BulletList
                                items={profile.technology_skills}
                            />
                        </View>
                    </View>
                </View>

                {/* Full-width summary */}
                <View style={styles.summary}>
                    <Text style={styles.summaryTitle}>
                        Summary:
                    </Text>

                    <Text style={styles.paragraph}>
                        {profile.summary}
                    </Text>
                </View>
            </Page>
        </Document>
    );
}
