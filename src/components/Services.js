import { Fragment, useEffect, useState } from "react";
import { Servicehashtag } from "../utilits";
import ServicePopup from "./popup/ServicePopup";

const serviceData = [
  {
    name: "Frontend Development",
    img: "img/service/1.jpg",
    description: [
      "Building high-performance, pixel-perfect web applications using React.js and Next.js. I craft responsive, accessible, and SEO-friendly interfaces that deliver exceptional user experiences across all devices and screen sizes.",
      "With 7+ years in the React ecosystem, I specialise in component architecture, state management with Redux and Redux Toolkit, performance optimisation, and seamless REST API integration. Every project is built with maintainability and scalability in mind.",
      "From complex fintech dashboards to eCommerce platforms and hospital management systems, I have delivered production-ready web applications across multiple industries — always focusing on clean code, fast load times, and smooth interactions.",
    ],
  },
  {
    name: "Mobile Development",
    img: "img/service/2.jpg",
    description: [
      "Developing cross-platform mobile applications using React Native that deliver a native-like experience on both iOS and Android from a single codebase — reducing cost without compromising quality.",
      "My React Native expertise covers navigation, push notifications, offline support, device APIs, and smooth animations. I follow platform-specific design guidelines to ensure each app feels natural on its target platform while sharing maximum logic across platforms.",
      "I have shipped real-world React Native apps used in production — including a hospital student rotation management system with assessment tools, feedback flows, and analytics charts — proving I can handle complex mobile product requirements end to end.",
    ],
  },
  {
    name: "UI Implementation",
    img: "img/service/3.jpg",
    description: [
      "Transforming Figma designs and wireframes into fully functional, interactive interfaces with precision. I implement complex UI components with smooth animations, micro-interactions, and thoughtful details using Material UI and custom CSS.",
      "I work closely with design teams to ensure every pixel is faithfully reproduced — from typography and spacing systems to colour tokens and dark mode support. I build reusable, well-typed component libraries that scale cleanly across large applications.",
      "My UI implementation approach prioritises accessibility (WCAG compliance), responsive layouts, cross-browser compatibility, and performance-optimised assets — ensuring your product looks and works great for every user on every device.",
    ],
  },
  {
    name: "Full Stack Integration",
    img: "img/service/4.jpg",
    description: [
      "Building end-to-end features that connect polished frontend interfaces with robust backend APIs. I develop RESTful APIs using Node.js and Express.js and wire them up to databases including MongoDB, MySQL, and PostgreSQL.",
      "With experience across the full stack, I understand the complete request lifecycle — from UI interactions to database queries. This lets me design efficient data flows, optimise API performance, and debug issues across the entire system rather than just one layer.",
      "I have also deployed and maintained applications on AWS and OpenShift, setting up environments and monitoring to keep production systems stable and reliable. I bring a frontend perspective to every backend decision, always thinking about how data shapes the user experience.",
    ],
  },
];

const Services = () => {
  const [current, setCurrent] = useState(0);
  const [activeData, setActiveData] = useState({});
  const [open, setOpen] = useState(false);
  useEffect(() => {
    Servicehashtag();
  }, [current]);

  return (
    <Fragment>
      <ServicePopup
        open={open}
        close={() => setOpen(false)}
        data={activeData}
      />
      <div className="orido_tm_section" id="service">
        <div className="orido_tm_service">
          <div className="container">
            <div className="orido_tm_main_title">
              <h3>
                <span>
                  Services
                  <br />I Provide
                </span>
              </h3>
            </div>
            <div className="service_list">
              <ul>
                {serviceData.map((service, i) => (
                  <li className={current == i ? "current" : ""} key={i}>
                    <div className="list_inner">
                      <div className="left">
                        <span className="number">{`0${i + 1}`}</span>
                        <h3 className="title">{service.name}</h3>
                      </div>
                      <div className="right">
                        <div className="text">
                          <p>{service.description[0].substring(0, 105)}...</p>
                        </div>
                        <div className="arrow">
                          <img
                            className="svg"
                            src="img/svg/top-arrow.svg"
                            alt=""
                          />
                        </div>
                      </div>
                      <a
                        className="orido_tm_full_link c-pointer"
                        onClick={() => {
                          setActiveData(service);
                          setOpen(true);
                          setCurrent(i);
                        }}
                      />
                      {/* Modalbox Info Start */}
                      <img
                        className="popup_service_image"
                        src="img/service/1.jpg"
                        alt=""
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <span className="ccc" />
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};
export default Services;
