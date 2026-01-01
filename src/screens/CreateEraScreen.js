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
import { suggestedEraTitles } from '../constants/themes';
import { typography } from '../constants/typography';
import { AuthContext } from '../context/AuthContext';
import { firestoreService } from '../services/firestoreService';

const CreateEraScreen = ({ navigation, route }) => {
  const { phase, tone } = route.params;
  const { user, setUserProfile } = useContext(AuthContext);
  const [title, setTitle] = useState(suggestedEraTitles[0]);
  const [loading, setLoading] = useState(false);

  const handleCreateEra = async () => {
    if (!title.trim()) {
      Alert.alert('Please enter an era title');
      return;
    }

    setLoading(true);
    try {
      const eraId = await firestoreService.createEra(user.uid, {
        title: title.trim(),
        phase,
        tone,
      });

      await firestoreService.updateUserCurrentEra(user.uid, eraId);
      
      setUserProfile((prev) => ({
        ...prev,
        currentEraId: eraId,
      }));

      Alert.alert('Era created!', `Welcome to "${title}"`);
      navigation.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      });
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSuggestion = (suggestion) => {
    setTitle(suggestion);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.title}>Name this era</Text>
          <Text style={styles.subtitle}>
            Give this phase of your life a gentle name
          </Text>
        </View>

        <TextInput
          style={styles.input}
          placeholder="Era title"
          placeholderTextColor={colors.textLight}
          value={title}
          onChangeText={setTitle}
          editable={!loading}
          multiline
          numberOfLines={3}
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suggestions</Text>
          <View style={styles.suggestions}>
            {suggestedEraTitles.map((suggestion, index) => (
              <TouchableOpacity
                key={index}
                style={styles.suggestionTag}
                onPress={() => handleSelectSuggestion(suggestion)}
                disabled={loading}
              >
                <Text style={styles.suggestionText}>{suggestion}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Phase</Text>
            <Text style={styles.detailValue}>
              {phase.charAt(0).toUpperCase() + phase.slice(1)}
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Tone</Text>
            <Text style={styles.detailValue}>
              {tone.charAt(0).toUpperCase() + tone.slice(1)}
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled]}
          onPress={handleCreateEra}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.buttonText}>Start this era</Text>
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
    paddingTop: 40,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 32,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: typography.sizes.base,
    color: colors.textLight,
    lineHeight: 24,
  },
  input: {
    backgroundColor: colors.offWhite,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: typography.sizes.base,
    color: colors.text,
    marginBottom: 32,
    textAlignVertical: 'top',
    minHeight: 80,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 12,
  },
  suggestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  suggestionTag: {
    backgroundColor: colors.offWhite,
    borderWidth: 1,
    borderColor: colors.lightGray,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  suggestionText: {
    fontSize: typography.sizes.sm,
    color: colors.text,
  },
  details: {
    backgroundColor: colors.offWhite,
    borderRadius: 8,
    padding: 16,
    gap: 16,
  },
  detailItem: {
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
    paddingBottom: 12,
  },
  detailLabel: {
    fontSize: typography.sizes.sm,
    color: colors.textLight,
    marginBottom: 4,
  },
  detailValue: {
    fontSize: typography.sizes.base,
    fontWeight: typography.weights.semibold,
    color: colors.text,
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
});

export default CreateEraScreen;
