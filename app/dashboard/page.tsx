// src/app/dashboard/page.tsx
import EditPage from './edit/page';
import HistoryPage from './history/page';
import FavoritesPage from './favorites/page';
import CreditsPage from './credits/page';

export default function DashboardAllPages() {
  return (
    <div className="space-y-12">
      {/* Edit Page Section */}
      <section>
        <EditPage />
      </section>

      {/* preset Page Section */}
      <section>
        {/* <PresetPage /> */}
      </section>

    </div>
  );
}