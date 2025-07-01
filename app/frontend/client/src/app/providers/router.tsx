import { Route, Switch } from "wouter";
import AuthPage from "@/pages/AuthPage/AuthPage";
import AuthPageBackground from "@/pages/AuthPageBackrounnd/AuthPageBackground";
import Home from "@/pages/Home";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";
import HomePage from "@/pages/HomePge/HomePage";

export function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={AuthPage} />
      <Route path="/background" component={AuthPageBackground} />
      <Route path="/home" component={HomePage} />
      <Route component={NotFoundPage} />
    </Switch>
  );
}
