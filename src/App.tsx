import React from "react";
import { Routes, Route } from "react-router-dom";
import {
  CoursePage,
  MainPage,
  NotFoundPage,
  GalleryPage,
  LoginPage,
  ProfilePage,
  StatPage,
  TermPage,
} from "./pages";
import { Layout } from "./components";
import { Provider } from "react-redux";
import { setupStore } from "./store/store";

function App() {
  return (
    <Provider store={setupStore()}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MainPage />} />
          <Route path="course" element={<CoursePage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="stat" element={<StatPage />} />
          <Route path="gallery/:name([1-9]\\d*)" element={<GalleryPage />} />
          <Route path="gallery)" element={<GalleryPage />} />
          <Route path="term/:number([1-9]|10)" element={<TermPage />} />
          <Route path="term" element={<TermPage />} />
          <Route path="gallery/*" element={<NotFoundPage />} />
          <Route path="term/*" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Provider>
  );
}

export default App;
