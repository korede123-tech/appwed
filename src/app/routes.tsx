import { createBrowserRouter } from "react-router";
import { HomeScreen } from "./screens/HomeScreen";
import { AddOpportunityScreen } from "./screens/AddOpportunityScreen";
import { AIAnalysisScreen } from "./screens/AIAnalysisScreen";
import { DiscoverScreen } from "./screens/DiscoverScreen";
import { TrackerScreen } from "./screens/TrackerScreen";
import { ProfileScreen } from "./screens/ProfileScreen";
import { SettingsScreen } from "./screens/SettingsScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeScreen,
  },
  {
    path: "/home",
    Component: HomeScreen,
  },
  {
    path: "/add-opportunity",
    Component: AddOpportunityScreen,
  },
  {
    path: "/ai-analysis",
    Component: AIAnalysisScreen,
  },
  {
    path: "/discover",
    Component: DiscoverScreen,
  },
  {
    path: "/tracker",
    Component: TrackerScreen,
  },
  {
    path: "/profile",
    Component: ProfileScreen,
  },
  {
    path: "/settings",
    Component: SettingsScreen,
  },
]);