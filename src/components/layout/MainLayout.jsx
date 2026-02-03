import React from "react";
import Header from "./Header";
import Footer from "./Footer";


const MainLayout = ({ children }) => {
  return (
    <div className="App">
      <Header />
      <main style={{ minHeight: 'calc(100vh - 300px)' }}>
        {children || (
          <div className="container" style={{ padding: '2rem 0' }}>
            <h1>Welcome to UNIQLO</h1>
            <p>Your content will appear here.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;