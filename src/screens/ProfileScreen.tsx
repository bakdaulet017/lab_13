import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type ProfileScreenProps = NativeStackScreenProps<RootStackParamList, 'Profile' | 'ProfileMain'>;

export default function ProfileScreen({ navigation, route }: ProfileScreenProps) {
  const userId = route.params?.userId ?? '123';
  const profileData = { id: userId, name: 'John Doe', username: '@johndoe', bio: 'Mobile developer', posts: 42, followers: 1200, following: 890, joinedDate: 'January 2024' };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.avatarPlaceholder}><Text style={styles.avatarText}>{profileData.name.charAt(0).toUpperCase()}</Text></View>
          <Text style={styles.name}>{profileData.name}</Text>
          <Text style={styles.username}>{profileData.username}</Text>
        </View>
        <View style={styles.infoSection}>
          <Text style={styles.bioLabel}>Bio</Text>
          <Text style={styles.bio}>{profileData.bio}</Text>
          <Text style={styles.infoLabel}>User ID</Text>
          <Text style={styles.infoValue}>{profileData.id}</Text>
        </View>
        <View style={styles.actionsContainer}>
          <TouchableOpacity style={styles.editButton} onPress={() => navigation.navigate('Settings')}>
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#f5f5f5' }, scrollContent: { padding: 20 }, header: { alignItems: 'center', marginBottom: 24 }, avatarPlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#0066cc', justifyContent: 'center', alignItems: 'center', marginBottom: 16 }, avatarText: { fontSize: 40, fontWeight: 'bold', color: '#ffffff' }, name: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 4 }, username: { fontSize: 16, color: '#666' }, infoSection: { backgroundColor: '#ffffff', borderRadius: 12, padding: 20, marginBottom: 24 }, bioLabel: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 8 }, bio: { fontSize: 14, color: '#666', lineHeight: 20, marginBottom: 16 }, infoLabel: { fontSize: 12, color: '#999', marginBottom: 4, marginTop: 12 }, infoValue: { fontSize: 14, color: '#333' }, actionsContainer: { gap: 12 }, editButton: { backgroundColor: '#0066cc', borderRadius: 8, padding: 16, alignItems: 'center' }, editButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' } });
