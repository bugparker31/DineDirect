import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Restaurant } from "@shared/schema";
import SearchSection from "@/components/search-section";
import RestaurantCard from "@/components/restaurant-card";
import AddRestaurantModal from "@/components/add-restaurant-modal";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Utensils, Plus, MapPin } from "lucide-react";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCuisine, setSelectedCuisine] = useState<string>("");

  const { data: restaurants, isLoading, error } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants"],
  });

  const { data: searchResults } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants/search", encodeURIComponent(searchQuery)],
    enabled: !!searchQuery,
  });

  const { data: filteredResults } = useQuery<Restaurant[]>({
    queryKey: ["/api/restaurants/cuisine", encodeURIComponent(selectedCuisine)],
    enabled: !!selectedCuisine,
  });

  const displayedRestaurants = searchQuery 
    ? searchResults 
    : selectedCuisine 
    ? filteredResults 
    : restaurants;

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="text-center">
          <p className="text-error text-lg mb-4">Failed to load restaurants</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white shadow-material sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <Utensils className="text-primary text-2xl" />
              <h1 className="text-xl font-medium text-primary">RestaurantPrep</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <SearchSection 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCuisine={selectedCuisine}
        onCuisineChange={setSelectedCuisine}
      />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-medium">
            {searchQuery ? `Search Results for "${searchQuery}"` : 
             selectedCuisine ? `${selectedCuisine} Restaurants` : 
             "Restaurants Near You"}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>Downtown Seattle</span>
          </div>
        </div>

        {/* Restaurant Grid */}
        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-material p-6">
                <Skeleton className="w-full h-48 mb-4" />
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-1/2 mb-4" />
                <div className="grid grid-cols-3 gap-3 mb-4">
                  {Array.from({ length: 3 }).map((_, j) => (
                    <Skeleton key={j} className="h-16" />
                  ))}
                </div>
                <Skeleton className="h-10 w-full" />
              </div>
            ))}
          </div>
        ) : displayedRestaurants && displayedRestaurants.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedRestaurants.map((restaurant) => (
              <RestaurantCard key={restaurant.id} restaurant={restaurant} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Utensils className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No restaurants found</h3>
            <p className="text-gray-600 mb-6">
              {searchQuery || selectedCuisine 
                ? "Try adjusting your search or filter criteria"
                : "Be the first to add a restaurant to RestaurantPrep!"}
            </p>
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Restaurant
            </Button>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-6 right-6 bg-secondary text-white w-14 h-14 rounded-full shadow-material hover:shadow-material-hover transition-all hover:scale-105 z-40 flex items-center justify-center"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Add Restaurant Modal */}
      <AddRestaurantModal 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen} 
      />
    </div>
  );
}
