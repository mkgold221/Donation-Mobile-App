import React from 'react';
import { SafeAreaView } from 'react-native';
import Header from '../../components/Header/Header';
import Tab from '../../components/Tab/Tab';
import Badge from '../../components/Badge/Badge';

import style from './style';
import globalStyle from '../../assets/styles/globalStyle';

import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';


const Home = () => {
  return (
    <SafeAreaView style={[globalStyle.backgroundWhite, globalStyle.flex]}>
      <Header title="Azzahri A." type={1} />

      {/* Tabs */}
      <Tab title="Highlight" isActive={true} />
      <Tab title="Profile" isActive={false} />

      {/* Badge */}
      <Badge title="Environment" />

      {/* Icon */}
      <FontAwesomeIcon icon={faSearch} size={24} color="#000" />
    </SafeAreaView>
  );
};

export default Home;
