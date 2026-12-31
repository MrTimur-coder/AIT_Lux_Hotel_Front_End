import { Global, css } from "@emotion/react";

const globalAppStyles = css`
  :root {
    --text: #6b6375;
    --text-h: #08060d;
    --bg: #fff;
    --border: #e5e4e7;
    --accent: rgb(170, 59, 255);
    --accent-bg: rgba(170, 59, 255, 0.1);
    --delete-btn: rgb(252, 51, 51);
    --shadow:
      rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px;

    --sans: system-ui, "Segoe UI", Roboto, sans-serif;
    --heading: system-ui, "Segoe UI", Roboto, sans-serif;

    font: 18px/1.45 var(--sans);
    letter-spacing: 0.18px;
    color-scheme: light;
    color: var(--text);
    background: var(--bg);
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    @media (max-width: 1024px) {
      font-size: 16px;
    }
  }

  * {
    box-sizing: border-box;
  }
  html,
  body {
    height: 100%;
    margin: 0;
  }
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  p,
  li {
    margin: 0;
    padding: 0;
  }
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    color: var(--text-h);
    font-family: var(--heading);
  }
  #root {
    display: flex;
    flex-direction: column;
    min-height: 100%;
    background-color: var(--bg);
  }
`;

function GlobalStyles() {
  return <Global styles={globalAppStyles} />;
}

export default GlobalStyles;
