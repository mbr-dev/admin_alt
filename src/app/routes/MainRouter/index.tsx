import * as Page from "@/app/pages";

import { Routes, Route, Navigate } from "react-router";

export const MainRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Page.Home />} />
      <Route path="/home" element={<Page.Home />} />
      <Route path="/indicators" element={<Page.Indicators />} />
      <Route path="/monitoring" element={<Page.Monitoring />} />
      <Route path="/didactic" element={<Page.ChoiceDidactic />} />
      <Route path="/support" element={<Page.Support />} />
      <Route path="/profile" element={<Page.Profile />} />
      <Route path="/notifications" element={<Page.Notifications />} />
      <Route path="/students" element={<Page.Students />} />
      <Route path="/child-registration" element={<Page.ChildRegistration />} />
      <Route path="/report-student" element={<Page.ReportStudent />} />
      <Route path="/groups" element={<Page.Groups />} />
      <Route path="/classes" element={<Page.Classes />} />
      <Route path="/units" element={<Page.Units />} />
      <Route path="/professionals" element={<Page.Professionals />} />
      <Route path="/sensory-room" element={<Page.SensoryRoom />} />
      <Route path="/alt_session" element={<Page.AltSession />} />
      <Route path="/alt_logs" element={<Page.AltLogs />} />
      <Route path="*" element={<Navigate to="/home" />} />
    </Routes>
  )
}