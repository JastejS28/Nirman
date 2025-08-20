import React from 'react';
import Layout from './components/Layout';
import ProcessPage from './pages/Process';
import './styles/components.css'; // Fixed import path

function App() {
  return (
    <Layout>
      <ProcessPage />
    </Layout>
  );
}

export default App;