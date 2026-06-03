export type User = {
  auth0Id: string;
  email: string;
};

export type UpdateUser = {
  name: string;
  address: string;
  city: string;
  country: string;
};

export type BackEndUser = {
  _id: string;
  email: string;
  name: string;
  address: string;
  city: string;
  country: string;
};

export type MenuItem = {
  _id?: string;
  name: string;
  price: number;
};

export type Restaurant = {
  _id: string;
  user: string;
  restaurantName?: string;
  restauranteName?: string;
  city: string;
  country: string;
  deliveryPrice: number;
  estimatedDeliveryTime: number;
  cuisines: string[];
  menuItems: MenuItem[];
  imageUrl: string;
  lastUpdate: string;
};

export type CartItem = {
  _id: string;
  name: string;
  price: number;
  quantity: number;
};

export type RestaurantSearchResponse = {
  data: Restaurant[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
};

export type CheckOutSessionRequest = {
  cartItems: {
    menuItemId: string;
    name: string;
    quantity: string;
  }[];
  deliveryDetails: {
    email: string;
    name: string;
    address: string;
    city: string;
    country: string;
  };
  restaurantId: string;
};

export type CheckOutSessionResponse = {
  url: string;
};

export type OrderStatus =
  | "placed"
  | "paid"
  | "inProgress"
  | "outForDelivery"
  | "delivered";

export type Order = {
  _id: string;
  restaurant: Restaurant;
  user: BackEndUser;
  cartItems: {
    menuItemId: string;
    name: string;
    quantity: string;
  }[];
  deliveryDetails: {
    name: string;
    address: string;
    city: string;
    country: string;
    email: string;
  };
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
};

export type UpdateOrderStatusRequest = {
  orderId: string;
  status: OrderStatus;
};