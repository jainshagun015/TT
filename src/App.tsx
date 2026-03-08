/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Vibe from "./pages/Vibe";
import Recommendations from "./pages/Recommendations";
import Destination from "./pages/Destination";
import Shortlist from "./pages/Shortlist";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/vibe" element={<Vibe />} />
        <Route path="/recommendations" element={<Recommendations />} />
        <Route path="/destination/:id" element={<Destination />} />
        <Route path="/shortlist" element={<Shortlist />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}
