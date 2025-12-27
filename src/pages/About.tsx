import { useEffect, useState } from "react";

function About() {
  const [info, setInfo] = useState<any>(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => res.json())
      .then((data) => setInfo(data));
  }, []);

  return (
    <div className="about">
      <div className="about__container">
        <h1>About Glassora</h1>

        <p>
          Welcome to Glassora {" "}
        {info ? `We are based in ${info.address?.city}.` : "Loading..."}
        </p>

        <h3>✨ Our Mission</h3>
        <p>
          We aim to provide stylish glasses with a personal touch from{" "}
          {info ? info?.company?.name : "Loading..."}.
        </p>

        <h3>📞 Contact</h3>
        <p>Email: {info ? info?.email : "Loading..."}</p>
        <p>Phone: {info ? info?.phone : "Loading..."}</p>
        <p>Website: {info ? info?.website : "Loading..."}</p>

        <h2>Thank you for choosing Glassora </h2>
      </div>
    </div>
  );
}

export default About;