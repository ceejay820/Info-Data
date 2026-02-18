import { Image } from 'react-native';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Linking, Dimensions } from 'react-native';
import { FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* --- HERO SECTION --- */}
      <View style={styles.heroSection}>
        <View style={styles.imageWrapper}>
          <View style={styles.glow} />
          <Image
            source={require('@/assets/images/Pfp-pic.png')}
            style={styles.profileImg}
          />
        </View>

        <View style={styles.textContent}>
          <Text style={styles.subtitle}>HELLO I'M</Text>
          <Text style={styles.title}>
            Christian James <Text style={styles.highlight}>Ambongan</Text>
          </Text>
          <Text style={styles.description}>
            A Beginner Developer & Designer, Focused on simplicity, usability, and continuous learning.
          </Text>

          <View style={styles.btnGroup}>
            <TouchableOpacity style={[styles.btn, styles.btnPrimary]} onPress={() => openLink('mailto:ambongan.christianjames22@gmail.com')}>
              <Text style={styles.btnText}>Message Me</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* --- ABOUT SECTION --- */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>ABOUT <Text style={styles.highlight}>ME</Text></Text>
        <View style={styles.headerLine} />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Me</Text>
        <Text style={styles.cardText}>
          I am a 21-year-old student, 3rd Year IT student, beginner developer and designer from Cagayan de Oro City. I focus on learning best practices and improving my technical skills step by step.
        </Text>
      </View>

      {/* Education Timeline */}
      <View style={[styles.card, { marginTop: 15 }]}>
        <Text style={styles.cardTitle}>Education Background</Text>
        <View style={styles.timelineItem}>
          <View style={styles.timelineDotActive}><View style={styles.dotInner} /></View>
          <View style={styles.timelineContent}>
            <Text style={styles.eduDegree}>BS in Information Technology</Text>
            <Text style={styles.eduSchool}>USTP</Text>
            <Text style={styles.eduYear}>2023 - Present</Text>
          </View>
        </View>
        <View style={styles.timelineItem}>
          <View style={styles.timelineDot} />
          <View style={styles.timelineContent}>
            <Text style={styles.eduDegree}>General Academic Strand</Text>
            <Text style={styles.eduSchool}>Balulang National HS</Text>
            <Text style={styles.eduYear}>2021 - 2023</Text>
          </View>
        </View>
      </View>

      {/* Programming Skills */}
      <View style={[styles.card, { marginTop: 15 }]}>
        <Text style={styles.cardTitle}>Programming Skills</Text>
        <SkillItem name="HTML" progress={0.57} color="#e34c26" />
        <SkillItem name="CSS" progress={0.48} color="#264de4" />
        <SkillItem name="JavaScript" progress={0.37} color="#f7df1e" />
        <SkillItem name="Python" progress={0.43} color="#3776ab" />
      </View>

      {/* --- PROJECTS SECTION --- */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>PRO<Text style={styles.highlight}>JECTS</Text></Text>
        <View style={styles.headerLine} />
      </View>

      <ProjectCard
        name="OSA Connect"
        meta="WEB APP | 2025"
        desc="Streamlined student violation tracker and notifier system."
        tags={['REACT', 'NODE', 'MONGO']}
      />

      <ProjectCard
        name="Cook Crate"
        meta="MOBILE APP | 2024"
        desc="User-friendly application for meal planning and recipes."
        tags={['FIGMA', 'PROTOTYPE']}
      />

      {/* --- CONTACT SECTION --- */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>CONTACT <Text style={styles.highlight}>ME</Text></Text>
        <View style={styles.headerLine} />
      </View>

      <View style={styles.contactRow}>
        <ContactPill icon="facebook" label="Facebook" color="#1877F2" />
        <ContactPill icon="envelope" label="Email" color="#DC143C" />
      </View>
      <View style={styles.contactRow}>
        <ContactPill icon="instagram" label="Instagram" color="#E4405F" />
        <ContactPill icon="tiktok" label="TikTok" color="#000000" />
      </View>

      <Text style={styles.footer}>Designed and Built by Me and AI | © 2025</Text>
    </ScrollView>
  );
}

// --- SUB-COMPONENTS ---
function SkillItem({ name, progress, color }: any) {
  return (
    <View style={styles.skillRow}>
      <View style={styles.skillInfo}>
        <Text style={styles.skillName}>{name}</Text>
        <Text style={styles.skillPercent}>{Math.round(progress * 100)}%</Text>
      </View>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress * 100}%`, backgroundColor: color }]} />
      </View>
    </View>
  );
}

function ProjectCard({ name, meta, desc, tags }: any) {
  return (
    <View style={styles.projCard}>
      <Text style={styles.projMeta}>{meta}</Text>
      <Text style={styles.projName}>{name}</Text>
      <Text style={styles.projDesc}>{desc}</Text>
      <View style={styles.tagWrap}>
        {tags.map((tag: string) => (
          <View key={tag} style={styles.tag}><Text style={styles.tagText}>{tag}</Text></View>
        ))}
      </View>
    </View>
  );
}

function ContactPill({ icon, label, color }: any) {
  return (
    <TouchableOpacity style={styles.contactPill}>
      <View style={[styles.contactIcon, { backgroundColor: color + '20' }]}>
        <FontAwesome5 name={icon} size={20} color={color} />
      </View>
      <Text style={styles.contactLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#080808' },
  contentContainer: { padding: 20, paddingTop: 60, paddingBottom: 100 },
  heroSection: { alignItems: 'center', marginBottom: 40 },
  imageWrapper: { width: 220, height: 220, borderRadius: 110, marginVertical: 30, justifyContent: 'center', alignItems: 'center' },
  glow: { position: 'absolute', width: '115%', height: '115%', backgroundColor: 'rgba(220, 20, 60, 0.15)', borderRadius: 130 },
  profileImg: { width: '100%', height: '100%', borderRadius: 110, borderWidth: 2, borderColor: 'rgba(220, 20, 60, 0.3)' },
  textContent: { alignItems: 'center' },
  subtitle: { color: '#DC143C', fontSize: 12, fontWeight: '700', letterSpacing: 2, marginBottom: 10 },
  title: { color: '#FFFFFF', fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 15 },
  highlight: { color: '#DC143C' },
  description: { color: '#cecece', fontSize: 14, textAlign: 'center', lineHeight: 22, paddingHorizontal: 10, marginBottom: 25 },
  btnGroup: { width: '80%' },
  btn: { paddingVertical: 14, borderRadius: 12, alignItems: 'center' },
  btnPrimary: { backgroundColor: '#DC143C' },
  btnText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },

  sectionHeader: { width: '100%', marginTop: 30, marginBottom: 20 },
  sectionTitle: { fontSize: 22, fontWeight: 'bold', color: '#FFFFFF', marginBottom: 8 },
  headerLine: { width: 40, height: 3, backgroundColor: '#DC143C' },

  card: { backgroundColor: '#111111', padding: 20, borderRadius: 16, width: '100%', borderWidth: 1, borderColor: '#222' },
  cardTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  cardText: { color: '#cecece', fontSize: 14, lineHeight: 22 },

  timelineItem: { flexDirection: 'row', marginBottom: 20 },
  timelineDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#444', marginTop: 5 },
  timelineDotActive: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: '#DC143C', alignItems: 'center', justifyContent: 'center' },
  dotInner: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#DC143C' },
  timelineContent: { marginLeft: 15, flex: 1 },
  eduDegree: { color: '#FFFFFF', fontSize: 15, fontWeight: 'bold' },
  eduSchool: { color: '#cecece', fontSize: 13 },
  eduYear: { color: '#666', fontSize: 12 },

  skillRow: { marginBottom: 15 },
  skillInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  skillName: { color: '#FFFFFF', fontSize: 14, fontWeight: '600' },
  skillPercent: { color: '#DC143C', fontSize: 13, fontWeight: 'bold' },
  progressBar: { height: 6, backgroundColor: '#222', borderRadius: 3 },
  progressFill: { height: '100%', borderRadius: 3 },

  projCard: { backgroundColor: '#111111', padding: 20, borderRadius: 16, marginBottom: 15, borderWidth: 1, borderColor: '#222' },
  projMeta: { color: '#DC143C', fontSize: 10, fontWeight: 'bold', letterSpacing: 1, marginBottom: 5 },
  projName: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
  projDesc: { color: '#cecece', fontSize: 14, lineHeight: 20, marginBottom: 15 },
  tagWrap: { flexDirection: 'row', gap: 8 },
  tag: { backgroundColor: '#222', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 20 },
  tagText: { color: '#FFF', fontSize: 10, fontWeight: 'bold' },

  contactRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  contactPill: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#111', padding: 12, borderRadius: 15, borderWidth: 1, borderColor: '#222' },
  contactIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  contactLabel: { color: '#FFF', fontSize: 13, fontWeight: '600' },

  footer: { color: '#444', textAlign: 'center', marginTop: 50, fontSize: 12 },
});
