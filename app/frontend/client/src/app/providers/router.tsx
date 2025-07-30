import { Route, Switch } from "wouter";
import AuthPage from "@/pages/AuthPage/AuthPage";
import AuthPageBackground from "@/pages/AuthPageBackrounnd/AuthPageBackground";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";
import HomePage from "@/pages/HomePge/HomePage";
import IntervieweesPage from "@/pages/IntervieweesPage/IntervieweesPage";
import PolygraphersPage from "@/pages/PolygraphersPage/PolygraphersPage";
import IntervieweeCardPage from "@/pages/IntervieweeCardPage/IntervieweeCardPage";

export function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={AuthPage} />
      <Route path="/background" component={AuthPageBackground} />
      <Route path="/home" component={HomePage} />
      <Route path="/home-28" component={IntervieweesPage} />
      <Route path="/home-28/:id" component={IntervieweeCardPage} />
      <Route path="/home-26" component={PolygraphersPage} />
      <Route component={NotFoundPage} />
    </Switch>
  );
}
