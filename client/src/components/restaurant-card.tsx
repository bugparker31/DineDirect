import { Restaurant } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Star, MapPin, UserCheck, Users, CreditCard, ScanBarcode, Bath, ArrowUp, ArrowDown, ArrowRight } from "lucide-react";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const getSeatingIcon = (style: string) => {
    return style === "hostess" ? UserCheck : Users;
  };

  const getPaymentIcon = (method: string) => {
    return method === "table" ? CreditCard : ScanBarcode;
  };

  const getBathroomIcon = (location: string) => {
    switch (location) {
      case "upstairs":
        return ArrowUp;
      case "downstairs":
        return ArrowDown;
      case "side":
        return ArrowRight;
      default:
        return Bath;
    }
  };

  const getSeatingColor = (style: string) => {
    return style === "hostess" ? "bg-green-50 text-secondary" : "bg-orange-50 text-accent";
  };

  const getPaymentColor = (method: string) => {
    return method === "table" ? "bg-blue-50 text-primary" : "bg-red-50 text-red-600";
  };

  const getBathroomColor = (location: string) => {
    switch (location) {
      case "upstairs":
        return "bg-purple-50 text-purple-600";
      case "downstairs":
        return "bg-green-50 text-green-600";
      case "side":
        return "bg-gray-50 text-gray-600";
      default:
        return "bg-orange-50 text-accent";
    }
  };

  const SeatingIcon = getSeatingIcon(restaurant.seatingStyle);
  const PaymentIcon = getPaymentIcon(restaurant.paymentMethod);
  const BathroomIcon = getBathroomIcon(restaurant.bathroomLocation);

  return (
    <div className="bg-white rounded-lg shadow-material hover:shadow-material-hover transition-shadow cursor-pointer">
      {restaurant.imageUrl && (
        <img 
          src={restaurant.imageUrl} 
          alt={`${restaurant.name} interior`} 
          className="w-full h-48 object-cover rounded-t-lg"
        />
      )}
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-lg font-medium">{restaurant.name}</h4>
          {restaurant.rating > 0 && (
            <div className="flex items-center text-yellow-400">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-gray-600 text-sm ml-1">{restaurant.rating}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span>{restaurant.address}</span>
        </div>
        
        <div className="flex items-center text-gray-600 text-sm mb-4">
          <span className="bg-gray-100 px-2 py-1 rounded text-xs">{restaurant.cuisine}</span>
          {restaurant.priceRange && (
            <span className="ml-2 text-xs">{restaurant.priceRange}</span>
          )}
        </div>

        {/* Dining Information Grid */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {/* Seating Info */}
          <div className="text-center">
            <div className={`rounded-lg p-3 mb-1 ${getSeatingColor(restaurant.seatingStyle)}`}>
              <SeatingIcon className="w-5 h-5 mx-auto" />
            </div>
            <div className="text-xs text-gray-600">
              {restaurant.seatingStyle === "hostess" ? "Hostess" : "Seat"}
            </div>
            <div className="text-xs font-medium">
              {restaurant.seatingStyle === "hostess" ? "Seated" : "Yourself"}
            </div>
          </div>
          
          {/* Payment Info */}
          <div className="text-center">
            <div className={`rounded-lg p-3 mb-1 ${getPaymentColor(restaurant.paymentMethod)}`}>
              <PaymentIcon className="w-5 h-5 mx-auto" />
            </div>
            <div className="text-xs text-gray-600">Pay at</div>
            <div className="text-xs font-medium">
              {restaurant.paymentMethod === "table" ? "Table" : "Register"}
            </div>
          </div>
          
          {/* Bathroom Info */}
          <div className="text-center">
            <div className={`rounded-lg p-3 mb-1 ${getBathroomColor(restaurant.bathroomLocation)}`}>
              <BathroomIcon className="w-5 h-5 mx-auto" />
            </div>
            <div className="text-xs text-gray-600">Bath</div>
            <div className="text-xs font-medium capitalize">{restaurant.bathroomLocation}</div>
          </div>
        </div>

        <Button className="w-full bg-primary text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
          View Details
        </Button>
      </div>
    </div>
  );
}
