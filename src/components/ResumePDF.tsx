import { Document, Page, Text, View, StyleSheet, Link } from "@react-pdf/renderer";
import { profile, education, experience, projects, certificates } from "../lib/portfolio";
import { skillCategories } from "../lib/skillsData";

// Theme Colors
const colors = {
  primary: "#0F172A", // slate-900
  secondary: "#334155", // slate-700
  accent: "#2563EB", // blue-600
  lightText: "#64748B", // slate-500
  border: "#E2E8F0", // slate-200
  background: "#F8FAFC", // slate-50
};

// Create styles for the PDF layout
const styles = StyleSheet.create({
  page: {
    fontFamily: "Helvetica",
    backgroundColor: "#ffffff",
    flexDirection: "row",
  },

  // Layout Columns
  leftColumn: {
    width: "35%",
    backgroundColor: colors.background,
    padding: 30,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    borderRightStyle: "solid",
  },
  rightColumn: {
    width: "65%",
    padding: 30,
  },

  // Typography
  name: {
    fontSize: 26,
    fontFamily: "Helvetica-Bold",
    color: colors.primary,
    marginBottom: 4,
    lineHeight: 1.2,
  },
  title: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: colors.accent,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: colors.primary,
    marginBottom: 10,
    marginTop: 15,
    borderBottomWidth: 2,
    borderBottomColor: colors.accent,
    paddingBottom: 4,
    textTransform: "uppercase",
  },
  leftSectionTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: colors.primary,
    marginBottom: 10,
    marginTop: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#CBD5E1",
    paddingBottom: 4,
    textTransform: "uppercase",
  },

  // Contact Info
  contactGroup: {
    marginBottom: 15,
  },
  contactItem: {
    fontSize: 9,
    color: colors.secondary,
    marginBottom: 6,
    flexDirection: "row",
    alignItems: "center",
  },
  contactLink: {
    color: colors.accent,
    textDecoration: "none",
  },

  // Shared Item Styles
  itemGroup: {
    marginBottom: 12,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 3,
  },
  itemTitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 11,
    color: colors.primary,
  },
  itemSubtitle: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    color: colors.secondary,
    marginBottom: 4,
  },
  itemDate: {
    fontSize: 9,
    color: colors.accent,
    fontFamily: "Helvetica-Bold",
  },

  // Bullet Points
  bulletPoint: {
    flexDirection: "row",
    marginBottom: 3,
    paddingLeft: 4,
  },
  bullet: {
    width: 8,
    fontSize: 10,
    color: colors.accent,
  },
  bulletText: {
    flex: 1,
    fontSize: 9.5,
    color: colors.secondary,
    lineHeight: 1.4,
  },

  // Projects
  techStack: {
    fontFamily: "Helvetica-Oblique",
    fontSize: 8.5,
    color: colors.lightText,
    marginTop: 3,
  },

  // Skills
  skillCategory: {
    fontFamily: "Helvetica-Bold",
    fontSize: 10,
    color: colors.primary,
    marginBottom: 3,
    marginTop: 6,
  },
  skillText: {
    fontSize: 9,
    color: colors.secondary,
    lineHeight: 1.4,
  },

  // Summary
  summaryText: {
    fontSize: 10,
    color: colors.secondary,
    lineHeight: 1.5,
    marginBottom: 5,
  },
  section: {
    marginBottom: 15,
  },
});

export const ResumeDocument = () => {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* LEFT COLUMN */}
        <View style={styles.leftColumn}>
          {/* Contact Details */}
          <View style={styles.contactGroup}>
            <Text style={styles.contactItem}>{profile.email}</Text>
            <Text style={styles.contactItem}>{profile.phone}</Text>
            <Text style={styles.contactItem}>{profile.location}</Text>
            <Text style={styles.contactItem}>
              <Link style={styles.contactLink} src={profile.linkedin}>
                LinkedIn Profile
              </Link>
            </Text>
            <Text style={styles.contactItem}>
              <Link style={styles.contactLink} src={profile.github}>
                GitHub Profile
              </Link>
            </Text>
          </View>

          {/* Skills */}
          <View>
            <Text style={styles.leftSectionTitle}>Skills</Text>
            {skillCategories
              .filter((cat) =>
                [
                  "programming-foundations",
                  "machine-learning",
                  "generative-ai-llm",
                  "agentic-ai-agents",
                  "rag-knowledge-systems",
                  "mlops-cloud-deployment",
                ].includes(cat.id),
              )
              .slice(0, 5)
              .map((cat, i) => (
                <View key={i}>
                  <Text style={styles.skillCategory}>{cat.category}</Text>
                  <Text style={styles.skillText}>
                    {cat.skills
                      .slice(0, 6)
                      .map((s) => s.name)
                      .join(", ")}
                  </Text>
                </View>
              ))}
          </View>

          {/* Education */}
          <View style={{ marginTop: 5 }}>
            <Text style={styles.leftSectionTitle}>Education</Text>
            {education.map((edu, i) => (
              <View key={i} style={styles.itemGroup}>
                <Text style={styles.itemTitle}>{edu.degree}</Text>
                <Text style={styles.itemSubtitle}>{edu.school}</Text>
                <Text style={{ fontSize: 8.5, color: colors.lightText, marginBottom: 2 }}>
                  {edu.period}
                </Text>
                <Text style={{ fontSize: 9, color: colors.secondary }}>{edu.field}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* RIGHT COLUMN */}
        <View style={styles.rightColumn}>
          {/* Header */}
          <View style={{ marginBottom: 15 }}>
            <Text style={styles.name}>{profile.name.toUpperCase()}</Text>
            <Text style={styles.title}>{profile.roles[0].toUpperCase()}</Text>
          </View>

          {/* Professional Summary */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Profile</Text>
            <Text style={styles.summaryText}>{profile.tagline}</Text>
          </View>

          {/* Experience */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Experience</Text>
            {experience.map((exp, i) => (
              <View key={i} style={styles.itemGroup}>
                <View style={styles.itemHeader}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.itemTitle}>{exp.role}</Text>
                    <Text style={styles.itemSubtitle}>{exp.org}</Text>
                  </View>
                  {exp.period ? <Text style={styles.itemDate}>{exp.period}</Text> : null}
                </View>
                {exp.points.map((point, j) => (
                  <View key={j} style={styles.bulletPoint}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>{point}</Text>
                  </View>
                ))}
              </View>
            ))}
          </View>

          {/* Projects */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Selected Projects</Text>
            {projects.slice(0, 4).map((proj, i) => (
              <View key={i} style={styles.itemGroup}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>{proj.title}</Text>
                  {proj.repo && (
                    <Link style={styles.itemDate} src={proj.repo}>
                      Source Code
                    </Link>
                  )}
                </View>
                <View style={styles.bulletPoint}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.bulletText}>{proj.full}</Text>
                </View>
                <Text style={styles.techStack}>Technologies: {proj.tech.join(", ")}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
};
