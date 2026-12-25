import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import HomePage from '../pages/HomePage';
import EmployeeCreatePage from '../pages/employee/EmployeeCreatePage';
import EmployeeSearchPage from '../pages/employee/EmployeeSearchPage';
import MultipleTabsPage from '../pages/more/MultipleTabsPage';
import MenuPage from '../pages/more/MenuPage';
import AutocompletePage from '../pages/more/AutocompletePage';
import CollapsibleContentPage from '../pages/more/CollapsibleContentPage';
import ImagesPage from '../pages/more/ImagesPage';
import SliderPage from '../pages/more/SliderPage';
import TooltipsPage from '../pages/more/TooltipsPage';
import PopupsPage from '../pages/more/PopupsPage';
import LinksPage from '../pages/more/LinksPage';
import CssPropertiesPage from '../pages/more/CssPropertiesPage';
import IframesPage from '../pages/more/IframesPage';
import { FrameOneEmbed, FrameThreeEmbed } from '../pages/more/EmbedPages';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Standalone embed routes for iFrames */}
      <Route path="/embed/frame-one" element={<FrameOneEmbed />} />
      <Route path="/embed/frame-three" element={<FrameThreeEmbed />} />

      {/* Main Magnus Dashboard Shell */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />

        <Route path="/employee/create" element={<EmployeeCreatePage />} />
        <Route path="/employee/edit/:id" element={<EmployeeCreatePage />} />
        <Route path="/employee/search" element={<EmployeeSearchPage />} />

        <Route path="/more/tabs" element={<MultipleTabsPage />} />
        <Route path="/more/menu" element={<MenuPage />} />
        <Route path="/more/autocomplete" element={<AutocompletePage />} />
        <Route path="/more/collapsible" element={<CollapsibleContentPage />} />
        <Route path="/more/images" element={<ImagesPage />} />
        <Route path="/more/slider" element={<SliderPage />} />
        <Route path="/more/tooltips" element={<TooltipsPage />} />
        <Route path="/more/popups" element={<PopupsPage />} />
        <Route path="/more/links" element={<LinksPage />} />
        <Route path="/more/css-properties" element={<CssPropertiesPage />} />
        <Route path="/more/iframes" element={<IframesPage />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
