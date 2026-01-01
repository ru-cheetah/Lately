import { useContext, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { AuthContext } from '../context/AuthContext';
import { firestoreService } from '../services/firestoreService';

const CloseEraScreen = ({ navigation, route }) => {
  const { eraId } = route.params;
  const { user, setUserProfile } = useContext(AuthContext);
  const [reflection, setReflection] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleCloseEra = async () => {
    setLoading(true);
    try {
      await firestoreService.closeEra(user.uid, eraId, reflection.trim());
      
      await firestoreService.updateUserCurrentEra(user.uid, null);
      
      setUserProfile((prev) => ({
        ...prev,
        currentEraId: null,
      }));

      Alert.alert('Era closed', 'Your moment is preserved');
      navigation.reset({
        index: 0,
        routes: [{ name: 'Onboarding' }],
      });
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  if (showConfirm) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.confirmContent}>
          <Text style={styles.confirmTitle}>Close this era?</Text>
          <Text style={styles.confirmText}>
            You can still view this era later, but you won't be able to add new
            moments to it.
          </Text>

          <View style={styles.buttonGroup}>
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowConfirm(false)}
              disabled={loading}
            >
              <Text style={styles.cancelButtonText}>Keep it open</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.confirmButton, loading && styles.buttonDisabled]}
              onPress={handleCloseEra}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.confirmButtonText}>Yes, close it</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.headerButton}>Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Close era</Text>
          <View style={{ width: 50 }} />
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>
            This era feels full. Would you like to close it?
          </Text>

          <Text style={styles.subtitle}>
            Reflect on what changed during this time (optional)
          </Text>

          <TextInput
            style={styles.textInput}
            placeholder="What changed for you during this era?"
            placeholderTextColor={colors.textLight}
            value={reflection}
            onChangeText={setReflection}
            multiline
            numberOfLines={6}
            editable={!loading}
          />

          <View style={styles.note}>
            <Text style={styles.noteText}>
              💭 This reflection will be saved with your era.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.cancelFooterButton}
          onPress={() => navigation.goBack()}
          disabled={loading}
        >
          <Text style={styles.cancelFooterButtonText}>Not yet</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={() => setShowConfirm(true)}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.buttonText}>Close this era</Text>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
    marginBottom: 24,
  },
  headerButton: {
    fontSize: typography.sizes.base,
    color: colors.accent,
    fontWeight: typography.weights.semibold,
  },
  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  content: {
    marginBottom: 24,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 16,
    lineHeight: 32,
  },
  subtitle: {
    fontSize: typography.sizes.base,
    color: colors.textLight,
    marginBottom: 24,
    lineHeight: 24,
  },
  textInput: {
    backgroundColor: colors.offWhite,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: typography.sizes.base,
    color: colors.text,
    marginBottom: 24,
    textAlignVertical: 'top',
  },
  note: {
    backgroundColor: colors.accentLight,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  noteText: {
    fontSize: typography.sizes.sm,
    color: colors.text,
    lineHeight: 20,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingVertical: 24,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    gap: 12,
  },
  cancelFooterButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelFooterButtonText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  button: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.white,
  },
  confirmContent: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: 'center',
  },
  confirmTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 16,
    textAlign: 'center',
    lineHeight: 32,
  },
  confirmText: {
    fontSize: typography.sizes.base,
    color: colors.textLight,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  buttonGroup: {
    gap: 12,
  },
  cancelButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
  },
  confirmButton: {
    backgroundColor: colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.white,
  },
});

export default CloseEraScreen;
