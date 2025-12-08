import { useState, useEffect } from 'react';
import VulnerabilityTabs from './Tabs/VulnerabilityTabs';
import XssUnsafe from './IDE_Template/XssUnsafe';
import XssSafe from './IDE_Template/XssSafe';

const HomePage = () => {
    const fullText = "Hi there! Welcome to Secure Code Web where you can practice and experience secure coding of different attack simulations.";
    const [displayedText, setDisplayedText] = useState('');
    const [activeTab, setActiveTab] = useState("sqlInjection");

  //text animation
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) {
        clearInterval(interval);
      }
    }, 50); // typing speed in ms

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '2rem', color: '#fff' }}>
      <h1>Secure Code Web</h1>
      <p>{displayedText}<span className="cursor">|</span></p>

      <VulnerabilityTabs activeTab={activeTab} onChange={setActiveTab} />
      <div style={{display: 'flex', padding: '2rem', flexDirection: 'column' }}>
        <div>
          <XssUnsafe />
        </div>
        <div>
          <XssSafe />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
