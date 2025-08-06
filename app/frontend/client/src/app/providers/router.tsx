import { Route, Switch } from "wouter";
import AuthPage from "@/pages/AuthPage/AuthPage";
import AuthPageBackground from "@/pages/AuthPageBackrounnd/AuthPageBackground";
import NotFoundPage from "@/pages/NotFoundPage/NotFoundPage";
import HomePage from "@/pages/HomePge/HomePage";
import IntervieweeCardPage from "@/pages/IntervieweeCardPage/IntervieweeCardPage";
import { IntervieweesPage } from "@/pages/IntervieweesPage/IntervieweesPage";
import { PolygraphersPage } from "@/pages/PolygraphersPage/PolygraphersPage";
import { HrSpecialistsPage } from "@/pages/HrSpecialistsPaage/HrSpecialistsPage";

export function AppRouter() {
  return (
    <Switch>
      <Route path="/" component={AuthPage} />
      <Route path="/background" component={AuthPageBackground} />
      <Route path="/home" component={HomePage} />
      <Route path="/interviewees" component={IntervieweesPage} />
      <Route path="/interviewees/:id" component={IntervieweeCardPage} />
      <Route path="/hrspecialists" component={HrSpecialistsPage} />
      <Route path="/polygraphers" component={PolygraphersPage} />
      <Route component={NotFoundPage} />
    </Switch>
  );
}
