import { AppRegistry } from "react-native";
// import { View } from "@tarojs/components";
import Index from "./pages/index";
import "./app.scss";

function App() {
  return <Index></Index>;
}

AppRegistry.registerComponent("learnrn", () => App);
