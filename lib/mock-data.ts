// Mock data for development (used when DB is not available)

export const mockUser = {
  id: "user_1",
  name: "Aryan Sharma",
  email: "aryan@college.edu",
  role: "BOTH" as const,
  rating: 4.8,
  totalRatings: 24,
  totalEarnings: 3200,
  image: null,
  bio: "CS student | Love helping people around campus",
  phone: "+91 9876543210",
  createdAt: new Date("2024-01-15"),
  isOnline: true,
};

export const mockRequests = [
  {
    id: "req_1",
    title: "Need lecture notes for Algorithms class",
    description: "Missed last 3 classes due to illness. Need complete notes for BFS, DFS, and Dijkstra's algorithm.",
    category: "NOTES",
    budget: 150,
    isBidding: true,
    status: "BIDDING",
    location: "Main Library",
    createdAt: new Date(Date.now() - 1000 * 60 * 15),
    createdBy: { id: "user_2", name: "Priya Patel", rating: 4.9 },
    bids: [
      { id: "bid_1", price: 120, eta: "30 mins", provider: { name: "Rahul K", rating: 4.7 }, message: "I have complete notes!" },
      { id: "bid_2", price: 100, eta: "1 hour", provider: { name: "Sneha M", rating: 4.5 }, message: "Can share digitally" },
    ],
  },
  {
    id: "req_2",
    title: "Print 50 pages double-sided",
    description: "Assignment submission, urgent. Need spiral binding too.",
    category: "PRINT",
    budget: 80,
    isBidding: false,
    status: "OPEN",
    location: "Block C Hostel",
    createdAt: new Date(Date.now() - 1000 * 60 * 5),
    createdBy: { id: "user_3", name: "Kiran Singh", rating: 4.6 },
    bids: [],
  },
  {
    id: "req_3",
    title: "Biryani from Sharma Dhaba",
    description: "2 plates chicken biryani + 1 raita. Pay on delivery.",
    category: "FOOD",
    budget: 250,
    isBidding: true,
    status: "OPEN",
    location: "Boys Hostel Block A, Room 204",
    createdAt: new Date(Date.now() - 1000 * 60 * 2),
    createdBy: { id: "user_4", name: "Dev Mehta", rating: 4.3 },
    bids: [],
  },
  {
    id: "req_4",
    title: "Ride to railway station",
    description: "Need a ride to Central Station at 6 AM tomorrow morning.",
    category: "RIDE",
    budget: 200,
    isBidding: true,
    status: "OPEN",
    location: "Main Gate",
    createdAt: new Date(Date.now() - 1000 * 60 * 30),
    createdBy: { id: "user_5", name: "Ananya Roy", rating: 4.8 },
    bids: [
      { id: "bid_3", price: 180, eta: "On time", provider: { name: "Aditya V", rating: 4.9 }, message: "I have a bike, comfortable ride" },
    ],
  },
];

export const mockOrders = [
  {
    id: "ord_1",
    status: "IN_PROGRESS",
    request: mockRequests[0],
    provider: { id: "user_6", name: "Rahul Kumar", rating: 4.7, image: null },
    startedAt: new Date(Date.now() - 1000 * 60 * 10),
    createdAt: new Date(Date.now() - 1000 * 60 * 20),
  },
  {
    id: "ord_2",
    status: "COMPLETED",
    request: { ...mockRequests[1], status: "COMPLETED" },
    provider: { id: "user_7", name: "Meera Joshi", rating: 4.5, image: null },
    startedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
    completedAt: new Date(Date.now() - 1000 * 60 * 30),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
];

export const mockMessages = [
  { id: "msg_1", content: "Hi! I've started working on your notes.", senderId: "user_6", createdAt: new Date(Date.now() - 1000 * 60 * 8) },
  { id: "msg_2", content: "Great! How long will it take?", senderId: "user_1", createdAt: new Date(Date.now() - 1000 * 60 * 7) },
  { id: "msg_3", content: "About 20 more minutes. I'm covering Dijkstra's now.", senderId: "user_6", createdAt: new Date(Date.now() - 1000 * 60 * 5) },
];

export const mockStats = {
  totalEarnings: 3200,
  completedOrders: 18,
  avgRating: 4.8,
  activeBids: 3,
};

export const categories = [
  { id: "NOTES", label: "Notes", emoji: "📚", color: "from-blue-500 to-cyan-500", description: "Lecture notes & study material" },
  { id: "PRINT", label: "Print", emoji: "🖨️", color: "from-green-500 to-emerald-500", description: "Printing & binding services" },
  { id: "FOOD", label: "Food", emoji: "🍕", color: "from-orange-500 to-red-500", description: "Food delivery on campus" },
  { id: "RIDE", label: "Ride", emoji: "🛵", color: "from-purple-500 to-violet-500", description: "Campus & local rides" },
  { id: "ERRANDS", label: "Errands", emoji: "🏃", color: "from-yellow-500 to-amber-500", description: "Quick tasks & errands" },
  { id: "TUTORING", label: "Tutoring", emoji: "🎓", color: "from-indigo-500 to-blue-500", description: "Academic help & tutoring" },
  { id: "LAUNDRY", label: "Laundry", emoji: "👕", color: "from-pink-500 to-rose-500", description: "Laundry & washing" },
  { id: "OTHER", label: "Other", emoji: "✨", color: "from-gray-500 to-slate-500", description: "Anything else" },
];
