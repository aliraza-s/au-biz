// Browser entry: hydrates the prerendered page.
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";

const site = JSON.parse(document.getElementById("site-data").textContent);
const page = document.getElementById("root").dataset.page;
hydrateRoot(document.getElementById("root"), <App site={site} page={page} />);
