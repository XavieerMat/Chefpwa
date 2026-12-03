import FavoritesList from "@/components/FavoritesList";
import PageTitle from "@/components/PageTitle";

export const metadata = { title: "Favoritos" };

export default function FavoritesPage() {
  return (
    <>
      <PageTitle eyebrow="Tu recetario" title="Favoritos">
        Se guardan en este dispositivo.
      </PageTitle>
      <FavoritesList />
    </>
  );
}
