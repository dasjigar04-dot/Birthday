
import React from 'react';
    import { Routes, Route } from 'react-router-dom';
    import Layout from '@/components/Layout';
    import HomePage from '@/pages/HomePage.jsx';
    import PhotoGalleryPage from '@/pages/PhotoGalleryPage.jsx';
    import OurMemoriesPage from '@/pages/OurMemoriesPage.jsx';
    import LoveQuiz from '@/pages/LoveQuiz.jsx';
    import SecretPage from '@/pages/SecretPage.jsx';
    import WhatIfPage from '@/pages/WhatIfPage.jsx';
    import SongsPage from '@/pages/SongsPage.jsx';
    import ThankYouPage from '@/pages/ThankYouPage.jsx';
    import NotFoundPage from '@/pages/NotFoundPage.jsx';

    function App() {
      return (
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="photos" element={<PhotoGalleryPage />} />
            <Route path="our-story" element={<OurMemoriesPage />} />
            <Route path="quiz" element={<LoveQuiz />} />
            <Route path="secret" element={<SecretPage />} />
            <Route path="what-if" element={<WhatIfPage />} />
            <Route path="songs" element={<SongsPage />} />
            <Route path="thank-you" element={<ThankYouPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      );
    }

    export default App;
