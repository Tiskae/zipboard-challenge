import { useState } from "react";
import "./App.scss";
import FAQItem from "./components/FAQItem/FAQItem";
import clsx from "clsx";

type FAQType = {
  id: number;
  title: string;
  details: string;
};

const faqs: FAQType[] = [
  {
    id: 1,
    title: "Q1. Lorem ipsum dolor sit amet consectetur?",
    details:
      "Lorem ipsum dolor sit amet consectetur. Sit mauris ante sed ullamcorper adipiscing. Cras tortor nunc sed risus sit dictum gravida nunc facilisis. Vulputate sit risus ornare integer ut faucibus posuere. Fringilla eros pulvinar lectus arcu adipiscing nunc. At posuere faucibus urna mattis ipsum velit augue penatibus elementum. Interdum sagittis mi lorem vitae dolor. In diam pulvinar leo elit massa varius aliquam eget. Ut proin urna in sit sodales. Fermentum viverra nisl pellentesque tortor fermentum proin justo purus mollis. Lorem ultrices integer nulla nulla enim amet scelerisque porta eu. Orci dictumst integer auctor turpis venenatis.",
  },
  {
    id: 2,
    title: "Q2. Lorem ipsum dolor sit amet consectetur?",
    details:
      "Lorem ipsum dolor sit amet consectetur. Velit a aliquet semper et cursus. Porttitor lectus sit eu sit vel quis arcu. Elit varius arcu eget diam egestas fusce magnis. Ut suspendisse scelerisque pulvinar proin. Ornare tristique ac ultricies posuere dolor massa faucibus viverra augue. Ornare interdum accumsan orci porta quis nunc venenatis. Nunc est at amet habitant enim a.",
  },
  {
    id: 3,
    title: "Q3. Lorem ipsum dolor sit amet consectetur?",
    details:
      "Lorem ipsum dolor sit amet consectetur. Velit a aliquet semper et cursus. Porttitor lectus sit eu sit vel quis arcu. Elit varius arcu eget diam egestas fusce magnis. Ut suspendisse scelerisque pulvinar proin. Ornare tristique ac ultricies posuere dolor massa faucibus viverra augue. Ornare interdum accumsan orci porta quis nunc venenatis. Nunc est at amet habitant enim a. ncfcndjkcnksnooaecmkldnklco cndkjncac akj va.",
  },
  {
    id: 4,
    title: "Q4. Lorem ipsum dolor sit amet consectetur?",
    details:
      "Lorem ipsum dolor sit amet consectetur. Enim ut justo quis lobortis arcu facilisis. Eu dictum lacinia leo massa sit eget id. At consequat molestie lorem integer adipiscing elementum eros dolor. Sit est aliquam diam nunc gravida massa nibh risus. Turpis lectus scelerisque amet velit rhoncus metus morbi. Gravida rutrum pellentesque lectus turpis nullam morbi nisl amet vel.",
  },
  {
    id: 5,
    title: "Q5. Lorem ipsum dolor sit amet consectetur?",
    details:
      "Lorem ipsum dolor sit amet consectetur. Enim ut justo quis lobortis arcu facilisis. Eu dictum lacinia leo massa sit eget id. At consequat molestie lorem integer adipiscing elementum eros dolor. Sit est aliquam diam nunc gravida massa nibh risus. Turpis lectus scelerisque amet velit rhoncus metus morbi. Gravida rutrum pellentesque lectus turpis nullam morbi nisl amet vel.",
  },
];

function App() {
  const [themeMode, setThemeMode] = useState<"light" | "dark">("light");

  const toggleTheme = () => setThemeMode((old) => (old === "dark" ? "light" : "dark"));

  return (
    <main className={clsx("container", themeMode === "dark" && "darkMode")}>
      <div className="theme-switch-container">
        <label className="switch">
          <input type="checkbox" checked={themeMode === "dark"} onChange={toggleTheme} />
          <span className="slider"></span>
        </label>
        <span className={clsx("theme-label", themeMode === "dark" && "white")}>
          {themeMode === "dark" ? "Dark Mode" : "Light Mode"}
        </span>
      </div>

      <h1 className={clsx("title", themeMode === "dark" && "darkMode")}>Frequently asked questions</h1>

      <div className="faqs">
        {faqs.map((faq) => (
          <FAQItem key={faq.id} title={faq.title} details={faq.details} themeMode={themeMode} />
        ))}
      </div>
    </main>
  );
}

export default App;
