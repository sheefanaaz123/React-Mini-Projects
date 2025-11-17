import { useState } from 'react';
import './Tabs.css';

export default function Tabs() {
  const [activeTab, setActiveTab] = useState('html');

  const tabs = [
    {
      id: 'html',
      label: 'HTML',
      content: <p>HTML stands for HyperText Markup Language.</p>,
    },
    {
      id: 'css',
      label: 'CSS',
      content: <p>CSS is used to style and layout web pages.</p>,
    },
    {
      id: 'js',
      label: 'JavaScript',
      content: <p>JavaScript adds interactivity to web pages.</p>,
    },
  ];

  return (
    <div>
      <div className="tabs-container">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={activeTab === tab.id ? 'tab active' : 'tab'}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {tabs.find((tab) => tab.id === activeTab)?.content}
      </div>
    </div>
  );
}
