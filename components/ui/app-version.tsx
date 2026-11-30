import * as Application from 'expo-application';
import Constants from 'expo-constants';

import { Spacing } from '@/constants/theme';

import { AppText } from './app-text';

/**
 * "Domilix version 1.2.0 (42)" at the bottom of the profile: the version and
 * build of the installed app (what support asks for), falling back to the
 * app config in Expo Go / web where there is no native build number.
 */
export function AppVersion() {
  const version = Application.nativeApplicationVersion ?? Constants.expoConfig?.version ?? '';
  const build = Application.nativeBuildVersion;
  if (!version) return null;
  const label = `Domilix version ${version}${build ? ` (${build})` : ''}`;
  return (
    <AppText
      variant="caption"
      color="onSurfaceVariant"
      selectable
      accessibilityLabel={label}
      style={{ textAlign: 'center', paddingVertical: Spacing.sm }}
    >
      {label}
    </AppText>
  );
}
