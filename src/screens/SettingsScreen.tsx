import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, SafeAreaView, ScrollView, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type SettingsScreenProps = { navigation: NativeStackNavigationProp<RootStackParamList, 'Settings'> };

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoPlay, setAutoPlay] = useState(true);
  const [analytics, setAnalytics] = useState(false);

  const handleLogout = () => {
    Alert.alert('Log Out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log Out', style: 'destructive', onPress: () => Alert.alert('Logged out successfully') },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.sectionContent}>
            <TouchableOpacity onPress={() => navigation.navigate('Profile', { userId: '123' } as any)} style={styles.settingRow}><Text style={styles.settingLabel}>Edit Profile</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert('Change Password')} style={styles.settingRow}><Text style={styles.settingLabel}>Change Password</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => Alert.alert('Privacy Settings')} style={styles.settingRow}><Text style={styles.settingLabel}>Privacy</Text></TouchableOpacity>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.sectionContent}>
            <View style={styles.settingRow}><View style={{flex:1}}><Text style={styles.settingLabel}>Push Notifications</Text><Text style={styles.settingDescription}>Receive notifications about activity</Text></View><Switch value={notifications} onValueChange={setNotifications} /></View>
            <View style={styles.settingRow}><View style={{flex:1}}><Text style={styles.settingLabel}>Dark Mode</Text><Text style={styles.settingDescription}>Use dark theme</Text></View><Switch value={darkMode} onValueChange={setDarkMode} /></View>
            <View style={styles.settingRow}><View style={{flex:1}}><Text style={styles.settingLabel}>Auto-play Videos</Text><Text style={styles.settingDescription}>Play videos automatically</Text></View><Switch value={autoPlay} onValueChange={setAutoPlay} /></View>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>
          <View style={styles.sectionContent}>
            <View style={styles.settingRow}><View style={{flex:1}}><Text style={styles.settingLabel}>Analytics</Text><Text style={styles.settingDescription}>Help improve the app</Text></View><Switch value={analytics} onValueChange={setAnalytics} /></View>
            <TouchableOpacity style={styles.settingRow} onPress={() => Alert.alert('Cache cleared')}><Text style={styles.settingLabel}>Clear Cache</Text></TouchableOpacity>
          </View>
        </View>
        <View style={styles.logoutSection}><TouchableOpacity style={styles.logoutButton} onPress={handleLogout}><Text style={styles.logoutButtonText}>Log Out</Text></TouchableOpacity></View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: '#f5f5f5' }, section: { marginTop: 24 }, sectionTitle: { fontSize: 14, fontWeight: '600', color: '#666', marginLeft: 20, marginBottom: 8, textTransform: 'uppercase' }, sectionContent: { backgroundColor: '#ffffff', borderRadius: 12, marginHorizontal: 16, overflow: 'hidden' }, settingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14, paddingHorizontal: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' }, settingLabel: { fontSize: 16, color: '#333' }, settingDescription: { fontSize: 12, color: '#999', marginTop: 2 }, logoutSection: { marginTop: 32, marginBottom: 32, paddingHorizontal: 16 }, logoutButton: { backgroundColor: '#dc3545', borderRadius: 8, padding: 16, alignItems: 'center' }, logoutButtonText: { color: '#ffffff', fontSize: 16, fontWeight: '600' } });
