import "../css/external.css";
import "../scss/style.scss";
import "../less/theme.less";
import { createGreeting } from "../ts/greeting.ts";

import { debounce } from "lodash-es";
const handleResize = debounce(() => {
  console.log(`Window width: ${window.innerWidth}px`);
}, 300);

window.addEventListener("resize", handleResize);

console.log(createGreeting("Student"));
console.log("Webpack Advanced is working");
