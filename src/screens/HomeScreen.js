import { useContext, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { AuthContext } from '../context/AuthContext';
import { firestoreService } from '../services/firestoreService';

const HomeScreen = ({ navigation }) => {
  const { user, userProfile } = useContext(AuthContext);
  const [era, setEra] = useState(null);
  const [moments, setMoments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEraAndMoments();
  }, []);

  const loadEraAndMoments = async () => {
    try {
      setLoading(true);
      const activeEra = await firestoreService.getActiveEra(user.uid);
      setEra(activeEra);

      if (activeEra) {
        const eraMonents = await firestoreService.getMoments(
          user.uid,
          activeEra.id
        );
        setMoments(eraMonents.reverse());
      }
    } catch (error) {
      Alert.alert('Error loading era', error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMoment = () => {
    navigation.navigate('AddMoment', { eraId: era.id });
  };

  const handleCloseEra = () => {
    navigation.navigate('CloseEra', { eraId: era.id });
  };

  const MomentCard = ({ moment }) => (
    <View style={styles.momentCard}>
      {moment.imageUrl && (
        <Image
          source={{ uri: moment.imageUrl }}
          style={styles.momentImage}
          resizeMode="cover"
        />
      )}
      {moment.text && (
        <View style={styles.momentText}>
          <Text style={styles.momentTextContent} numberOfLines={3}>
            {moment.text}
          </Text>
        </View>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  if (!era) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No era yet</Text>
          <Text style={styles.emptyText}>Create one to get started</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.eraTitle}>{era.title}</Text>
          <Text style={styles.eraMeta}>
            {moments.length} moment{moments.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <TouchableOpacity onPress={handleCloseEra} style={styles.closeButton}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {moments.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No moments yet</Text>
            <Text style={styles.emptyText}>
              Capture something when you're ready
            </Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {moments.map((moment) => (
              <MomentCard key={moment.id} moment={moment} />
            ))}
          </View>
        )}
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={handleAddMoment}
        activeOpacity={0.7}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eraTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 4,
  },
  eraMeta: {
    fontSize: typography.sizes.sm,
    color: colors.textLight,
  },
  closeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 6,
  },
  closeButtonText: {
    fontSize: typography.sizes.sm,
    color: colors.text,
    fontWeight: typography.weights.medium,
  },
  scrollContent: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    paddingBottom: 100,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  momentCard: {
    width: '48%',
    backgroundColor: colors.offWhite,
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.lightGray,
    minHeight: 160,
  },
  momentImage: {
    width: '100%',
    height: 120,
    backgroundColor: colors.lightGray,
  },
  momentText: {
    padding: 12,
    paddingTop: 8,
  },
  momentTextContent: {
    fontSize: typography.sizes.sm,
    color: colors.text,
    lineHeight: 18,
  },
  emptyState: {
    paddingVertical: 60,
    alignItems: 'center',
  },
  emptyTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semibold,
    color: colors.text,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: typography.sizes.base,
    color: colors.textLight,
  },
  fab: {
    position: 'absolute',
    bottom: 32,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.text,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  fabIcon: {
    fontSize: 32,
    color: colors.white,
    fontWeight: typography.weights.light,
  },
});

export default HomeScreen;
