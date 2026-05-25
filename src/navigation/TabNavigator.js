import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import AppointmentScreen from '../screens/AppointmentScreen';
import MedicineScreen from '../screens/MedicineScreen';
import ProfileScreen from '../screens/ProfileScreen';
import BottomTabBar from '../components/BottomTabBar';
import { useLanguage } from '../i18n';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const { t } = useLanguage();

  const labels = [t('nav_home'), t('nav_appointment'), t('nav_medicine'), t('nav_profile')];

  return (
    <Tab.Navigator
      tabBar={(props) => <BottomTabBar {...props} labels={labels} />}
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Tab.Screen name="HomeScreen" component={HomeScreen} />
      <Tab.Screen name="AppointmentScreen" component={AppointmentScreen} />
      <Tab.Screen name="MedicineScreen" component={MedicineScreen} />
      <Tab.Screen name="ProfileScreen" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
