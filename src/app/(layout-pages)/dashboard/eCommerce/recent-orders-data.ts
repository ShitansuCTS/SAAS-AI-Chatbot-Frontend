export type OrderStatus = "Completed" | "Pending" | "Canceled"

export type Order = {
  id: number
  name: string
  image: string
  category: string
  amount: number
  vendor: string
  status: OrderStatus
  rating: number
  date: string
}

export const orderStatuses: OrderStatus[] = ["Completed", "Pending", "Canceled"]

export const orders: Order[] = [
  { id: 1, name: "MacBook Pro", image: "/products/01.png", category: "Laptops", amount: 2199, vendor: "Olivia Martin", status: "Completed", rating: 5.0, date: "2025-02-14" },
  { id: 2, name: "iPhone 16 Pro", image: "/products/02.png", category: "Phones", amount: 1499, vendor: "James Anderson", status: "Completed", rating: 4.8, date: "2025-02-13" },
  { id: 3, name: "Gaming Keyboard", image: "/products/03.png", category: "Accessories", amount: 189, vendor: "Sophia Carter", status: "Pending", rating: 4.3, date: "2025-02-12" },
  { id: 4, name: "4K Smart TV", image: "/products/04.png", category: "Televisions", amount: 899, vendor: "Michael Brown", status: "Completed", rating: 4.7, date: "2025-02-11" },
  { id: 5, name: "AirPods Max", image: "/products/05.png", category: "Audio", amount: 549, vendor: "Emma Wilson", status: "Canceled", rating: 3.9, date: "2025-02-10" },
  { id: 6, name: "Gaming Chair", image: "/products/06.png", category: "Furniture", amount: 329, vendor: "Daniel Thomas", status: "Completed", rating: 4.6, date: "2025-02-09" },
  { id: 7, name: "iPad Air", image: "/products/07.png", category: "Tablets", amount: 599, vendor: "Isabella Moore", status: "Completed", rating: 4.7, date: "2025-02-08" },
  { id: 8, name: "Mechanical Mouse", image: "/products/08.png", category: "Accessories", amount: 79, vendor: "Liam Johnson", status: "Pending", rating: 4.1, date: "2025-02-07" },
  { id: 9, name: "Sony WH-1000XM5", image: "/products/09.png", category: "Audio", amount: 399, vendor: "Ava Davis", status: "Completed", rating: 4.9, date: "2025-02-06" },
  { id: 10, name: "Samsung Galaxy S25", image: "/products/10.png", category: "Phones", amount: 1199, vendor: "Noah Miller", status: "Pending", rating: 4.5, date: "2025-02-05" },
  { id: 11, name: "Dell UltraSharp 27", image: "/products/11.png", category: "Monitors", amount: 649, vendor: "Mia Garcia", status: "Completed", rating: 4.6, date: "2025-02-04" },
  { id: 12, name: "Apple Watch Ultra", image: "/products/12.png", category: "Wearables", amount: 799, vendor: "Ethan Clark", status: "Canceled", rating: 3.8, date: "2025-02-03" },
  { id: 13, name: "Standing Desk", image: "/products/13.png", category: "Furniture", amount: 459, vendor: "Charlotte Lewis", status: "Completed", rating: 4.4, date: "2025-02-02" },
  { id: 14, name: "Logitech Webcam", image: "/products/14.png", category: "Accessories", amount: 129, vendor: "Benjamin Walker", status: "Pending", rating: 4.0, date: "2025-02-01" },
  { id: 15, name: "PlayStation 5", image: "/products/16.png", category: "Gaming", amount: 499, vendor: "Amelia Hall", status: "Completed", rating: 4.9, date: "2025-01-31" },
  { id: 16, name: "Bluetooth Speaker", image: "/products/16.png", category: "Audio", amount: 149, vendor: "Lucas Young", status: "Canceled", rating: 3.7, date: "2025-01-30" },
]
