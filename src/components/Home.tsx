import React from "react";

const Home: React.FC = () => {
  return (
    // <div style={{backgroundImage:`url('bgg.jpg')`, width: "100vw", height:"100vh",
    //   margin:0,
    //   padding:0
    // }}>
    <div>
    {/* <img sizes="(max-width: 600px) 480px, 800px" src="bgg.jpg"></img> */}
    <section style={{ padding: "2rem", textAlign: "center" , color:"red"}}>
      <h1>Hi, I'm Your Name</h1>
      <h2>Frontend Developer | React Specialist</h2>
      <p>
        Welcome to my online resume. Explore my skills, experience, and projects!
      </p>
    </section>
    </div>
  );
};

export default Home;

