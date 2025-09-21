import React, { useState, useEffect } from 'react';
import { ShoppingBag, Star, ArrowRight, Zap, Shield, Truck } from 'lucide-react';
import './Home.css'
import Banner from '../components/Banner';
import Featured from '../components/Featured';

const Home = () => {

  return (
    <>
        <Banner />
        <Featured/>
   </>
  );
};

export default Home;