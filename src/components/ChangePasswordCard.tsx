import { useState } from 'react';
import { Alert, StyleSheet, Text } from 'react-native';
import { Card } from './Card';
import { Field } from './Field';
import { PrimaryButton } from './PrimaryButton';
import { changePassword } from '../api/auth';
import { colors } from '../theme';

/** Same card on every profile screen: current password, new password, confirm. */
export function ChangePasswordCard({ style }: { style?: object }) {
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setError('');
    if (!current) return setError('Enter your current password.');
    if (next.length < 8) return setError('New password must be at least 8 characters.');
    if (next !== confirm) return setError('The two new passwords do not match.');
    setBusy(true);
    try {
      await changePassword({ currentPassword: current, newPassword: next });
      setCurrent('');
      setNext('');
      setConfirm('');
      Alert.alert('Password changed', 'Use your new password the next time you sign in.');
    } catch (err: any) {
      setError(err?.message || 'Could not change password.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card style={style}>
      <Text style={styles.section}>Change password</Text>
      <Field label="Current password" icon="lock-closed-outline" value={current} onChangeText={setCurrent} secureTextEntry autoComplete="current-password" />
      <Field label="New password" icon="key-outline" value={next} onChangeText={setNext} secureTextEntry autoComplete="new-password" />
      <Field label="Confirm new password" icon="key-outline" value={confirm} onChangeText={setConfirm} secureTextEntry autoComplete="new-password" error={error || undefined} />
      <PrimaryButton title="Change password" loading={busy} onPress={save} />
    </Card>
  );
}

const styles = StyleSheet.create({
  section: { fontWeight: '800', color: colors.text, marginBottom: 14, fontSize: 16 },
});
