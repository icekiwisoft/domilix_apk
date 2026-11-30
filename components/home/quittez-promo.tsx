import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { AppText, Card } from '@/components/ui';
import { Radii, Sizes, Spacing } from '@/constants/theme';
import { openQuittez } from '@/lib/quittez';

const ICON_SIZE = 56;

/** Card promoting Quittez le pays, the sister app for studying abroad. */
export function QuittezPromo() {
  return (
    <Card
      onPress={openQuittez}
      accessibilityRole="link"
      accessibilityLabel="Découvrir Quittez le pays, l'application pour préparer vos études à l'étranger"
      style={styles.card}
    >
      <Image source={require('@/assets/images/quittez-promo.webp')}
        contentFit="cover" contentPosition="top right" style={StyleSheet.absoluteFill} accessible={false} />
      <View pointerEvents="none" style={styles.tint} />
      <View style={styles.row}>
        <Image
          source={require('@/assets/images/quittez-icon.png')}
          style={styles.icon}
          accessibilityIgnoresInvertColors
        />
        <View style={styles.text}>
          <AppText variant="caption" style={styles.caption}>
            Nouvelle app Domilix
          </AppText>
          <AppText variant="bodyStrong" style={styles.white}>Quittez le pays</AppText>
          <AppText variant="bodySm" style={styles.white}>
            Étudier à l’étranger : destinations et démarches.
          </AppText>
        </View>
        <MaterialIcons name="open-in-new" size={Sizes.icon} color="#fff" />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { overflow: 'hidden', backgroundColor: '#071a3d' },
  tint: { position: 'absolute', top: 0, bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(7, 26, 61, 0.76)' },
  white: { color: '#fff' },
  caption: { color: '#d6ffec' },
  row: { flexDirection: 'row', alignItems: 'center', gap: Spacing.ms },
  icon: { width: ICON_SIZE, height: ICON_SIZE, borderRadius: Radii.tile },
  text: { flex: 1, gap: Spacing.xxs },
});
