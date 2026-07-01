import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Trash2, Shield, FileText, Share2, Star, Github } from 'lucide-react-native';
import { THEME } from '../utils/helpers';
import { clearAllTransactions } from '../storage/expenseStorage';

export default function SettingsScreen() {
  const handleClearData = () => {
    Alert.alert(
      "Réinitialiser les données",
      "Êtes-vous sûr de vouloir supprimer toutes vos transactions ? Cette action est irréversible.",
      [
        { text: "Annuler", style: "cancel" },
        { 
          text: "Supprimer", 
          style: "destructive", 
          onPress: async () => {
            await clearAllTransactions();
            Alert.alert("Succès", "Toutes les données ont été supprimées.");
          } 
        }
      ]
    );
  };

  const openLink = (url) => {
    Linking.openURL(url).catch(() => Alert.alert("Erreur", "Impossible d'ouvrir le lien."));
  };

  const SettingItem = ({ icon: Icon, title, onPress, color = THEME.text, showBorder = true }) => (
    <TouchableOpacity 
      style={[styles.item, showBorder && styles.border]} 
      onPress={onPress}
    >
      <View style={styles.itemLeft}>
        <Icon size={22} color={color} />
        <Text style={[styles.itemText, { color }]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Paramètres</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Données</Text>
          <SettingItem 
            icon={Trash2} 
            title="Effacer toutes les données" 
            onPress={handleClearData} 
            color="#FF453A"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Légal & Infos</Text>
          <SettingItem 
            icon={Shield} 
            title="Politique de Confidentialité" 
            onPress={() => openLink('https://github.com/KINGAMAV/atchaibai2/blob/main/PRIVACY_POLICY.md')} 
          />
          <SettingItem 
            icon={FileText} 
            title="Conditions d'Utilisation" 
            onPress={() => openLink('https://github.com/KINGAMAV/atchaibai2/blob/main/TERMS.md')} 
          />
          <SettingItem 
            icon={Github} 
            title="Code Source (GitHub)" 
            onPress={() => openLink('https://github.com/KINGAMAV/atchaibai2')} 
            showBorder={false}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Soutenir l'app</Text>
          <SettingItem 
            icon={Star} 
            title="Noter l'application" 
            onPress={() => Alert.alert("Info", "Lien vers le store bientôt disponible.")} 
          />
          <SettingItem 
            icon={Share2} 
            title="Partager avec des amis" 
            onPress={() => Alert.alert("Info", "Fonctionnalité de partage bientôt disponible.")} 
            showBorder={false}
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.version}>Atchaibai v1.0.0</Text>
          <Text style={styles.copyright}>© 2024 Patrick Amavi</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: THEME.background,
  },
  header: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: THEME.text,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  section: {
    marginBottom: 25,
    backgroundColor: THEME.card,
    borderRadius: 16,
    marginHorizontal: 20,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: THEME.muted,
    marginBottom: 8,
    marginLeft: 20,
    marginTop: 15,
    textTransform: 'uppercase',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 16,
    marginLeft: 15,
  },
  border: {
    borderBottomWidth: 1,
    borderBottomColor: THEME.border,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
  },
  version: {
    color: THEME.muted,
    fontSize: 14,
  },
  copyright: {
    color: THEME.muted,
    fontSize: 12,
    marginTop: 5,
  },
});
