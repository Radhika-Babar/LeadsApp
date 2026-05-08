// src/screens/ManageLeadsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  Linking,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ManageLeads'>;
};

type Lead = {
  id: string;
  name: string;
  project: string;
  phone: string;
  assignedBy: string;
  date: string;
  status: string;
  callTag: string;
};

const LEADS: Lead[] = [
  {
    id: '1',
    name: 'Vikas Chauhan',
    project: 'Karyan Square',
    phone: '+91-9810635723',
    assignedBy: 'Deepti Bhardwaj',
    date: '19-04-2026',
    status: 'In Progress',
    callTag: 'Call Later',
  },
  {
    id: '2',
    name: 'Vikas Chauhan',
    project: 'Karyan Square',
    phone: '+91-9810635723',
    assignedBy: 'Deepti Bhardwaj',
    date: '19-04-2026',
    status: 'In Progress',
    callTag: 'Call Later',
  },
  {
    id: '3',
    name: 'Vikas Chauhan',
    project: 'Karyan Square',
    phone: '+91-9810635723',
    assignedBy: 'Deepti Bhardwaj',
    date: '19-04-2026',
    status: 'In Progress',
    callTag: 'Call Later',
  },
  {
    id: '4',
    name: 'Vikas Chauhan',
    project: 'Karyan Square',
    phone: '+91-9810635723',
    assignedBy: 'Deepti Bhardwaj',
    date: '19-04-2026',
    status: 'In Progress',
    callTag: 'Call Later',
  },
];

const StatusBadge = ({
  label,
  color,
  textColor = '#fff',
}: {
  label: string;
  color: string;
  textColor?: string;
}) => (
  <View style={[styles.badge, { backgroundColor: color }]}>
    <Text style={[styles.badgeText, { color: textColor }]}>{label}</Text>
  </View>
);

const LeadCard = ({ item }: { item: Lead }) => (
  <View style={styles.card}>
    {/* Top Row */}
    <View style={styles.cardTopRow}>
      <Text style={styles.leadName}>{item.name}</Text>
      <View style={styles.badgeRow}>
        <StatusBadge label={item.callTag} color="#f0f0f0" textColor="#555" />
        <View style={{ width: 6 }} />
        <StatusBadge label={item.status} color="#5a8c2e" />
      </View>
    </View>

    {/* Project & Phone */}
    <Text style={styles.projectText}>
      {item.project}{' '}
      <Text style={styles.phoneText}>({item.phone})</Text>
    </Text>

    {/* Assigned + Date */}
    <View style={styles.metaRow}>
      <Text style={styles.metaText}>Assigned by: {item.assignedBy}</Text>
      <Text style={styles.metaText}>{item.date}</Text>
    </View>

    {/* Divider */}
    <View style={styles.divider} />

    {/* Action Buttons */}
    <View style={styles.actionRow}>
      <TouchableOpacity
        style={styles.actionBtn}
        onPress={() =>
          Linking.openURL(`tel:${item.phone.replace(/[^0-9+]/g, '')}`)
        }
      >
        <Text style={styles.actionIcon}>📞</Text>
        <Text style={styles.actionText}>Call</Text>
      </TouchableOpacity>

      <View style={styles.actionDivider} />

      <TouchableOpacity
        style={styles.actionBtn}
        onPress={() =>
          Linking.openURL(
            `https://wa.me/${item.phone.replace(/[^0-9]/g, '')}`
          )
        }
      >
        <Text style={styles.actionIcon}>💬</Text>
        <Text style={styles.actionText}>Whatsapp</Text>
      </TouchableOpacity>

      <View style={styles.actionDivider} />

      <TouchableOpacity style={styles.actionBtn}>
        <Text style={styles.actionIcon}>👁</Text>
        <Text style={styles.actionText}>View</Text>
      </TouchableOpacity>
    </View>
  </View>
);

export default function ManageLeadsScreen({ navigation }: Props) {
  const [search, setSearch] = useState('');

  const filtered = LEADS.filter(
    l =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.project.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#f5f5f5" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Manage Leads</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search leads"
            placeholderTextColor="#aaa"
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Text style={{ fontSize: 20 }}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Lead List */}
      <FlatList
        data={filtered}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <LeadCard item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      {/* Bottom Buttons */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.outlineBtn}>
          <Text style={styles.outlineBtnText}>View all leads</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.solidBtn}>
          <Text style={styles.solidBtnText}>Multiple assign</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#fff',
  },
  backBtn: {
    marginRight: 12,
    padding: 4,
  },
  backArrow: {
    fontSize: 22,
    color: '#333',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ebebeb',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    marginRight: 10,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#222',
  },
  filterBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
  },
  listContent: {
    padding: 14,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  leadName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#5a8c2e',
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
  },
  projectText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    marginBottom: 4,
  },
  phoneText: {
    fontWeight: '400',
    color: '#555',
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  metaText: {
    fontSize: 12,
    color: '#888',
  },
  divider: {
    height: 1,
    backgroundColor: '#f0f0f0',
    marginBottom: 10,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  actionIcon: {
    fontSize: 14,
    marginRight: 5,
  },
  actionText: {
    fontSize: 13,
    color: '#444',
    fontWeight: '500',
  },
  actionDivider: {
    width: 1,
    height: 22,
    backgroundColor: '#e0e0e0',
  },
  bottomBar: {
    flexDirection: 'row',
    padding: 14,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ebebeb',
    gap: 12,
  },
  outlineBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#5a8c2e',
    borderRadius: 30,
    paddingVertical: 13,
    alignItems: 'center',
  },
  outlineBtnText: {
    color: '#5a8c2e',
    fontSize: 14,
    fontWeight: '600',
  },
  solidBtn: {
    flex: 1,
    backgroundColor: '#5a8c2e',
    borderRadius: 30,
    paddingVertical: 13,
    alignItems: 'center',
    elevation: 3,
  },
  solidBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
});