import { Navigate, type RouteObject } from 'react-router';
import { AppLayout } from '@/components/app-layout';
import { ApplicationsPage } from '@/pages/applications-page';
import { BasicInfoPage } from '@/pages/basic-info-page';
import { CareerPage } from '@/pages/career-page';
import { EducationPage } from '@/pages/education-page';
import { LicensesPage } from '@/pages/licenses-page';
import { NotFoundPage } from '@/pages/not-found-page';
import { PdfPage } from '@/pages/pdf-page';
import { TextsPage } from '@/pages/texts-page';
import { UnexpectedErrorPage } from '@/pages/unexpected-error-page';

export const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      {
        // ページの中でエラーが起きても、メニューは残す
        errorElement: <UnexpectedErrorPage />,
        children: [
          { index: true, element: <Navigate to="/basic-info" replace /> },
          { path: 'basic-info', element: <BasicInfoPage /> },
          { path: 'education', element: <EducationPage /> },
          { path: 'career', element: <CareerPage /> },
          { path: 'licenses', element: <LicensesPage /> },
          { path: 'texts', element: <TextsPage /> },
          { path: 'applications', element: <ApplicationsPage /> },
          { path: 'pdf', element: <PdfPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
  },
];
