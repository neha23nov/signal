import { Suspense, lazy } from "react";
import { BrowserRouter, Route, Routes, useParams } from "react-router-dom";

const SearchPage = lazy(() =>
  import("@/pages/SearchPage").then((m) => ({ default: m.SearchPage }))
);
const ProfileDetailPage = lazy(() =>
  import("@/pages/ProfileDetailPage").then((m) => ({ default: m.ProfileDetailPage }))
);

function RouteFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center text-ink-faint text-sm font-mono">
      Loading…
    </div>
  );
}

/** Remounts ProfileDetailPage whenever the username param changes, so its
 * loading/data state resets cleanly without a synchronous setState-in-effect. */
function ProfileDetailRoute() {
  const { username } = useParams<{ username: string }>();
  return <ProfileDetailPage key={username} />;
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<SearchPage />} />
          <Route path="/profile/:username" element={<ProfileDetailRoute />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
