// Mock user data
const mockUsers = [
  {
    id: 2,
    user_name: "sarah-abuzeneh",
    first_name: "Sarah",
    last_name: "Abu Zeneh",
    profile_img: "https://i.pinimg.com/236x/d1/4a/b5/d14ab57b9ddcfa1240ffabd13f8b609c.jpg",
    pin: "Sa1234",
    balance: 1600,
    birthday: "2000-10-20",
    transactions: [...]
  }
];

// Mock login function
export const mockLogin = async (username, pin) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Simulate random API failures (10% chance)
  if (Math.random() < 0.1) {
    throw new Error('API unreachable');
  }
  
  const user = mockUsers.find(u => u.user_name === username && u.pin === pin);
  
  if (!user) {
    throw new Error('Invalid credentials');
  }
  
  return user;
};