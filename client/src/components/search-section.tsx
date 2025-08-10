import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Pizza, Sandwich, Carrot, Fish } from "lucide-react";

interface SearchSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCuisine: string;
  onCuisineChange: (cuisine: string) => void;
}

export default function SearchSection({ 
  searchQuery, 
  onSearchChange, 
  selectedCuisine, 
  onCuisineChange 
}: SearchSectionProps) {
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const handleSearch = () => {
    onSearchChange(localQuery);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const cuisineFilters = [
    { name: "Italian", icon: Pizza },
    { name: "American", icon: Sandwich },
    { name: "Mexican", icon: Carrot },
    { name: "Seafood", icon: Fish },
  ];

  const handleCuisineFilter = (cuisine: string) => {
    if (selectedCuisine === cuisine) {
      onCuisineChange("");
    } else {
      onCuisineChange(cuisine);
      onSearchChange(""); // Clear search when filtering by cuisine
    }
  };

  return (
    <section className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-medium text-center mb-6">Find Restaurant Dining Info</h2>
          
          {/* Search Bar */}
          <div className="relative">
            <Input
              type="text"
              placeholder="Search restaurants by name or location..."
              value={localQuery}
              onChange={(e) => setLocalQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition-all"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Button 
              onClick={handleSearch}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-primary text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Search
            </Button>
          </div>
          
          {/* Filter Chips */}
          <div className="flex flex-wrap gap-2 mt-4">
            {cuisineFilters.map(({ name, icon: Icon }) => (
              <Button
                key={name}
                variant="outline"
                size="sm"
                onClick={() => handleCuisineFilter(name)}
                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                  selectedCuisine === name
                    ? "bg-primary text-white border-primary"
                    : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200"
                }`}
              >
                <Icon className="w-4 h-4 mr-1" />
                {name}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
