import { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ActivityIndicator, ScrollView, Linking
} from 'react-native';
import { useColors, Radius } from '../constants/theme';
import { textWidth } from '../constants/layout';
import { useTheme } from '../lib/theme';
import { useLang } from '../lib/lang';
import { useAnnounce } from '../lib/a11y';

const API_BASE = 'https://domainwatch-production-1943.up.railway.app';

export default function DeveloperScreen() {
  const { dark } = useTheme();
  const { t } = useLang();
  const c = useColors(dark);

  const [email, setEmail] = useState('');
  const [label, setLabel] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const requestKey = async () => {
    const e = email.trim().toLowerCase();
    if (!e) return;
    setLoading(true);
    setSuccess('');
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/developer/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: e, label: label.trim() || undefined })
      });
      const data = await res.json();
      if (data.success) setSuccess(t('developer.key_sent'));
      else setError(data.error || t('developer.err_create'));
    } catch {
      setError(t('home.err_server'));
    } finally {
      setLoading(false);
    }
  };

  useAnnounce(success);
  useAnnounce(error);

  const inputStyle = [s.input, { backgroundColor: c.surface2, borderColor: c.inputBorder, borderWidth: 1.5, color: c.text }];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.bg }} contentContainerStyle={s.container}>
      <Text style={[s.subtitle, { color: c.textMuted }]}>{t('developer.intro')}</Text>

      <View style={[s.section, { backgroundColor: c.surface, borderColor: c.border }]}>
        <Text accessibilityRole="header" style={[s.sectionTitle, { color: c.accent }]}>{t('developer.endpoint')}</Text>
        <View style={s.code}>
          <Text style={s.codeText}>GET /api/v1/check?domain={t('developer.example')}</Text>
        </View>
        <View style={s.code}>
          <Text style={s.codeText}>Authorization: Bearer dk_...</Text>
        </View>
      </View>

      <View style={[s.section, { backgroundColor: c.surface, borderColor: c.border }]}>
        <Text accessibilityRole="header" style={[s.sectionTitle, { color: c.accent }]}>{t('developer.limits')}</Text>
        <Text style={[s.info, { color: c.textMuted }]}>• {t('developer.limit_requests')}</Text>
        <Text style={[s.info, { color: c.textMuted }]}>• {t('developer.limit_keys')}</Text>
        <Text style={[s.info, { color: c.textMuted }]}>• {t('developer.limit_free')}</Text>
      </View>

      <View style={[s.section, { backgroundColor: c.surface, borderColor: c.border }]}>
        <Text accessibilityRole="header" style={[s.sectionTitle, { color: c.accent }]}>{t('developer.get_key')}</Text>
        <TextInput
          accessibilityLabel={t('a11y.email_field')}
          style={inputStyle} placeholder={t('common.email_placeholder')}
          placeholderTextColor={c.textDim}
          value={email} onChangeText={setEmail}
          autoCapitalize="none" keyboardType="email-address"
        />
        <TextInput
          accessibilityLabel={t('developer.label_field')}
          style={inputStyle} placeholder={t('developer.label_field')}
          placeholderTextColor={c.textDim}
          value={label} onChangeText={setLabel}
        />
        <TouchableOpacity accessibilityRole="button" style={[s.button, { backgroundColor: c.accent }]} onPress={requestKey} disabled={loading}>
          {loading ? <ActivityIndicator accessibilityLabel={t('a11y.loading')} color={c.onFill} /> : <Text style={[s.buttonText, { color: c.onFill }]}>{t('developer.send_key')}</Text>}
        </TouchableOpacity>
        {success ? (
          <View style={[s.feedbackBox, { backgroundColor: c.successDim, borderColor: c.successBorder }]}>
            <Text style={[s.feedbackText, { color: c.success }]}>{success}</Text>
          </View>
        ) : null}
        {error ? (
          <View style={[s.feedbackBox, { backgroundColor: c.dangerDim, borderColor: c.dangerBorder }]}>
            <Text style={[s.feedbackText, { color: c.danger }]}>{error}</Text>
          </View>
        ) : null}
      </View>

      <View style={[s.section, { backgroundColor: c.surface, borderColor: c.border }]}>
        <Text accessibilityRole="header" style={[s.sectionTitle, { color: c.accent }]}>{t('developer.links')}</Text>
        <TouchableOpacity accessibilityRole="link" accessibilityLabel={t('developer.docs')} onPress={() => Linking.openURL('https://www.doomname.com/docs.html')}>
          <Text style={[s.link, { color: c.accent }]}>📄 {t('developer.docs')} →</Text>
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="link" accessibilityLabel="GitHub" onPress={() => Linking.openURL('https://github.com/Epilouptique/domainwatch')} style={{ marginTop: 12 }}>
          <Text style={[s.link, { color: c.accent }]}>🐙 GitHub →</Text>
        </TouchableOpacity>
        <TouchableOpacity accessibilityRole="link" accessibilityLabel={t('developer.status')} onPress={() => Linking.openURL('https://stats.uptimerobot.com/TZd3LdVQWB')} style={{ marginTop: 12 }}>
          <Text style={[s.link, { color: c.accent }]}>📊 {t('developer.status')} →</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { ...textWidth, padding: 16, paddingTop: 24, gap: 12 },
  subtitle: { fontSize: 14, marginBottom: 8, lineHeight: 20 },
  section: {
    borderRadius: Radius.lg, padding: 16,
    borderWidth: 1,
  },
  sectionTitle: {
    fontSize: 11, fontWeight: '600', marginBottom: 12,
    textTransform: 'uppercase', letterSpacing: 0.8,
  },
  code: {
    backgroundColor: '#1a1a18', borderRadius: Radius.sm,
    padding: 12, marginBottom: 8,
  },
  codeText: { color: '#e8eaf0', fontFamily: 'monospace', fontSize: 12 },
  input: {
    minHeight: 48, borderRadius: Radius.md, paddingHorizontal: 14, marginBottom: 10,
    borderWidth: 1, fontSize: 15,
  },
  button: {
    minHeight: 48, paddingVertical: 8, paddingHorizontal: 12, borderRadius: Radius.md,
    justifyContent: 'center', alignItems: 'center',
  },
  buttonText: { textAlign: 'center', fontWeight: '600', fontSize: 15 },
  feedbackBox: { borderRadius: Radius.md, borderWidth: 1, padding: 12, marginTop: 10 },
  feedbackText: { fontSize: 13 },
  info: { fontSize: 14, marginBottom: 6 },
  link: { fontSize: 15, fontWeight: '500' },
});
