import React, { useEffect, useState } from 'react';
import { Link } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen, Surface } from '@/components/Screen';
import { Heading, Body, Caption } from '@/components/Text';
import { Button } from '@/components/Button';
import { colors, spacing } from '@/constants/theme';
import { mythsApi } from '@/api/endpoints';
import type { Myth } from '@/types/api';
import { apiMessage } from '@/utils/apiValue';

export default function HomeScreen() {
  const [myth, setMyth] = useState<Myth | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    mythsApi.list('EN')
      .then((response) => setMyth(response.data.myths?.[0] ?? null))
      .catch((requestError) => setError(apiMessage(requestError)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Screen contentContainerStyle={styles.content}>
      <View style={styles.top}>
        <View style={styles.brand}>
          <View style={styles.brandMark}>
            <Ionicons name="leaf" size={22} color={colors.white} />
          </View>
          <View>
            <Caption style={styles.brandEyebrow}>INTYOZA · RWANDA</Caption>
            <Heading style={styles.brandTitle}>Space to grow.</Heading>
          </View>
        </View>
        <View style={styles.sun}>
          <Ionicons name="sunny-outline" size={22} color={colors.ink} />
        </View>
      </View>

      <Surface style={styles.hero}>
        <View pointerEvents="none" style={styles.heroGlowLarge} />
        <View pointerEvents="none" style={styles.heroGlowSmall} />
        <View style={styles.heroContent}>
          <View style={styles.heroEyebrow}>
            <Ionicons name="sparkles" size={13} color="#F2C66D" />
            <Caption style={styles.kicker}>YOUR HEALTH, YOUR QUESTIONS</Caption>
          </View>
          <Heading style={styles.heroTitle}>Feel informed. Make choices that are right for you.</Heading>
          <Body style={styles.heroCopy}>
            Explore trusted learning, find youth-friendly care, or ask a private question.
          </Body>
          <Link href="/(tabs)/learn" asChild>
            <Button title="Explore learning" onPress={() => {}} secondary />
          </Link>
        </View>
      </Surface>

      <View style={styles.sectionHeader}>
        <View>
          <Heading style={styles.sectionTitle}>Explore Intyoza</Heading>
          <Caption>Helpful, private, and here for you</Caption>
        </View>
        <Ionicons name="arrow-down-circle-outline" size={23} color={colors.fern} />
      </View>

      <View style={styles.grid}>
        <Feature
          href="/(tabs)/care"
          icon="location-outline"
          title="Find care"
          detail="Youth-friendly services near you"
          tone={colors.mint}
        />
        <Feature
          href="/(tabs)/ask"
          icon="chatbubble-ellipses-outline"
          title="Ask privately"
          detail="Get supportive answers"
          tone="#F7EED9"
        />
        <Feature
          href="/myths"
          icon="sparkles-outline"
          title="Myth Buster"
          detail="Discover facts you can trust"
          tone="#E9EAF6"
        />
        <Feature
          href="/community"
          icon="people-outline"
          title="Community"
          detail="Learn alongside your peers"
          tone="#F5E4E0"
        />
        <Feature
          href="/support"
          icon="heart-outline"
          title="Talk to someone"
          detail="Request professional support"
          tone="#E9EAF6"
          wide
        />
      </View>

      <Surface style={styles.mythCard}>
        <View style={styles.mythHeading}>
          <View style={styles.mythIcon}>
            <Ionicons name="bulb-outline" size={18} color="#8C6424" />
          </View>
          <View>
            <Caption style={styles.mythKicker}>A LITTLE CLARITY</Caption>
            <Heading style={styles.mythTitle}>Myth Buster</Heading>
          </View>
        </View>
        {loading ? (
          <ActivityIndicator color={colors.forest} />
        ) : error ? (
          <Body>{error}</Body>
        ) : myth ? (
          <>
            <Body style={styles.myth}>{myth.mythText}</Body>
            <View style={styles.fact}>
              <Caption style={styles.factLabel}>THE FACT</Caption>
              <Body>{myth.factText}</Body>
            </View>
          </>
        ) : (
          <Caption>No facts are available right now.</Caption>
        )}
      </Surface>

      <View style={styles.privacy}>
        <Ionicons name="shield-checkmark-outline" size={16} color={colors.fern} />
        <Caption style={styles.privacyText}>
          Your questions are personal. We’re here to help you make informed choices.
        </Caption>
      </View>
    </Screen>
  );
}

function Feature({
  href,
  icon,
  title,
  detail,
  tone,
  wide = false,
}: {
  href: '/(tabs)/care' | '/(tabs)/ask' | '/myths' | '/community' | '/support';
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  detail: string;
  tone: string;
  wide?: boolean;
}) {
  return (
    <Link href={href} asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${title}. ${detail}`}
        style={({ pressed }) => [styles.feature, wide && styles.featureWide, pressed && styles.featurePressed]}>
        <View style={styles.featureTop}>
          <View style={[styles.featureIcon, { backgroundColor: tone }]}>
            <Ionicons name={icon} size={20} color={colors.forest} />
          </View>
          <View style={styles.featureArrow}>
            <Ionicons name="arrow-forward" size={15} color={colors.fern} />
          </View>
        </View>
        <View style={styles.featureCopy}>
          <Body style={styles.featureTitle}>{title}</Body>
          <Caption>{detail}</Caption>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: spacing.lg },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xs },
  brand: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  brandMark: { width: 46, height: 46, borderRadius: 16, backgroundColor: colors.forest, alignItems: 'center', justifyContent: 'center' },
  brandEyebrow: { color: colors.fern, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  brandTitle: { fontSize: 22, lineHeight: 27 },
  sun: { width: 44, height: 44, borderRadius: 16, backgroundColor: '#F5E7C8', alignItems: 'center', justifyContent: 'center' },
  hero: { position: 'relative', overflow: 'hidden', backgroundColor: colors.forest, borderColor: colors.forest, padding: spacing.xl, minHeight: 292 },
  heroGlowLarge: { position: 'absolute', width: 190, height: 190, borderRadius: 95, right: -66, top: -72, backgroundColor: colors.fern, opacity: 0.55 },
  heroGlowSmall: { position: 'absolute', width: 94, height: 94, borderRadius: 47, right: 24, top: 44, backgroundColor: '#6A9B79', opacity: 0.2 },
  heroContent: { zIndex: 1, gap: spacing.md },
  heroEyebrow: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  kicker: { color: '#D5E9DE', letterSpacing: 1, fontSize: 10, fontWeight: '800' },
  heroTitle: { color: colors.white, fontSize: 28, lineHeight: 35, maxWidth: 330 },
  heroCopy: { color: '#D9E9E1', maxWidth: 340 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.sm },
  sectionTitle: { fontSize: 20, lineHeight: 26 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  feature: { width: '48%', minHeight: 148, flexGrow: 1, flexBasis: '46%', justifyContent: 'space-between', backgroundColor: colors.white, borderWidth: 1, borderColor: colors.line, borderRadius: 20, padding: spacing.md },
  featureWide: { width: '100%', flexBasis: '100%', minHeight: 116 },
  featurePressed: { opacity: 0.82, transform: [{ scale: 0.985 }] },
  featureTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  featureIcon: { height: 42, width: 42, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  featureArrow: { height: 30, width: 30, borderRadius: 15, backgroundColor: colors.paper, alignItems: 'center', justifyContent: 'center' },
  featureCopy: { gap: 4 },
  featureTitle: { fontWeight: '700', fontSize: 14 },
  mythCard: { gap: spacing.md, backgroundColor: '#FFFCF5', borderColor: '#F0E7D5' },
  mythHeading: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  mythIcon: { width: 40, height: 40, borderRadius: 14, backgroundColor: '#F7EED9', alignItems: 'center', justifyContent: 'center' },
  mythKicker: { color: '#8C6424', fontSize: 10, fontWeight: '800', letterSpacing: 0.8 },
  mythTitle: { fontSize: 18, lineHeight: 23 },
  myth: { fontWeight: '700', fontSize: 17, lineHeight: 24 },
  fact: { gap: 5, borderLeftWidth: 3, borderLeftColor: colors.fern, paddingLeft: spacing.md },
  factLabel: { color: colors.forest, fontWeight: '800', letterSpacing: 0.8 },
  privacy: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, paddingHorizontal: spacing.md, paddingBottom: spacing.sm },
  privacyText: { flex: 1, textAlign: 'center', fontSize: 11 },
});
