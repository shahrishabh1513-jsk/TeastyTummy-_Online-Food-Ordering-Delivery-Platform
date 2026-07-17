/* ============================================
   RT FOODLAND — STATIC DATA LAYER
   Backend-ready: swap this file for API calls later.
   ============================================ */

// helper to build an Unsplash URL with a safe fallback baked in via onerror in render functions
function img(id, w = 600) {
  return `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
}
function fallbackImg(seed, w = 600, h = 400) {
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

const CATEGORIES = [
  { id: "pizza", name: "Pizza", emoji: "🍕" },
  { id: "burger", name: "Burger", emoji: "🍔" },
  { id: "gujarati", name: "Gujarati", emoji: "🥘" },
  { id: "punjabi", name: "Punjabi", emoji: "🍛" },
  { id: "chinese", name: "Chinese", emoji: "🥡" },
  { id: "south-indian", name: "South Indian", emoji: "🥞" },
  { id: "north-indian", name: "North Indian", emoji: "🍲" },
  { id: "biryani", name: "Biryani", emoji: "🍚" },
  { id: "pasta", name: "Pasta", emoji: "🍝" },
  { id: "sandwich", name: "Sandwich", emoji: "🥪" },
  { id: "icecream", name: "Ice Cream", emoji: "🍨" },
  { id: "dessert", name: "Dessert", emoji: "🍰" },
  { id: "coffee", name: "Coffee", emoji: "☕" },
  { id: "tea", name: "Tea", emoji: "🍵" },
  { id: "drinks", name: "Drinks", emoji: "🥤" },
  { id: "healthy", name: "Healthy", emoji: "🥗" },
  { id: "street-food", name: "Street Food", emoji: "🌮" },
  { id: "combo", name: "Combo Meals", emoji: "🍱" }
];

const RESTAURANTS = [
  { id: 1, name: "Pizza Palace", cuisine: "Pizza • Italian • Fast Food", rating: 4.5, time: "25-30 min", distance: "1.2 km", open: true, offer: "50% OFF up to ₹100", banner: img("1513104890138-7c749659a591"), area: "Navrangpura" },
  { id: 2, name: "Burger Hub", cuisine: "Burgers • American • Fries", rating: 4.3, time: "20-25 min", distance: "0.8 km", open: true, offer: "Buy 1 Get 1 Free", banner: img("1550547660-d9450f859349"), area: "Satellite" },
  { id: 3, name: "Royal Punjabi", cuisine: "Punjabi • North Indian • Tandoor", rating: 4.6, time: "30-35 min", distance: "2.1 km", open: true, offer: "20% OFF above ₹299", banner: img("1567188040759-fb8a883dc6d8"), area: "Vastrapur" },
  { id: 4, name: "Chinese Express", cuisine: "Chinese • Asian • Noodles", rating: 4.2, time: "22-28 min", distance: "1.5 km", open: true, offer: "Free Delivery", banner: img("1585032226651-759b368d7246"), area: "Bopal" },
  { id: 5, name: "South Spice", cuisine: "South Indian • Dosa • Idli", rating: 4.7, time: "18-24 min", distance: "0.9 km", open: true, offer: "30% OFF up to ₹120", banner: img("1630383249896-424e482df921"), area: "Maninagar" },
  { id: 6, name: "Gujarati Rasoi", cuisine: "Gujarati • Thali • Farsan", rating: 4.8, time: "28-32 min", distance: "1.8 km", open: true, offer: "Flat ₹75 OFF", banner: img("1601050690597-df0568f70950"), area: "Paldi" },
  { id: 7, name: "Italian Corner", cuisine: "Pasta • Pizza • Continental", rating: 4.4, time: "26-30 min", distance: "2.4 km", open: false, offer: "15% OFF", banner: img("1481931098730-318b6f776db0"), area: "Thaltej" },
  { id: 8, name: "BBQ House", cuisine: "BBQ • Grill • Kebabs", rating: 4.5, time: "32-38 min", distance: "3.0 km", open: true, offer: "Combo @ ₹299", banner: img("1544025162-d76694265947"), area: "S.G. Highway" },
  { id: 9, name: "Healthy Kitchen", cuisine: "Healthy • Salads • Bowls", rating: 4.6, time: "20-25 min", distance: "1.1 km", open: true, offer: "10% OFF everyday", banner: img("1490645935967-10de6ba17061"), area: "Prahladnagar" },
  { id: 10, name: "Street Food Cafe", cuisine: "Street Food • Chaat • Rolls", rating: 4.3, time: "15-20 min", distance: "0.6 km", open: true, offer: "Flat 40% OFF", banner: img("1601050690597-df0568f70950"), area: "CG Road" }
];

const FOODS = [
  { id: 101, restId: 1, name: "Margherita Pizza", cat: "pizza", desc: "Classic cheese & tomato on a hand-tossed base", price: 249, oldPrice: 329, rating: 4.5, veg: true, best: true, img: img("1565299624946-b28f40a0ae38") },
  { id: 102, restId: 1, name: "Farmhouse Pizza", cat: "pizza", desc: "Loaded with capsicum, onion, tomato & corn", price: 299, oldPrice: 379, rating: 4.4, veg: true, img: img("1571407970349-bc81e7e96d47") },
  { id: 103, restId: 1, name: "Pepperoni Pizza", cat: "pizza", desc: "Double pepperoni with mozzarella cheese", price: 349, oldPrice: 429, rating: 4.6, veg: false, best: true, img: img("1628840042765-356cda07504e") },
  { id: 104, restId: 7, name: "Peri Peri Pizza", cat: "pizza", desc: "Spicy peri peri sauce with grilled veggies", price: 319, oldPrice: 389, rating: 4.3, veg: true, img: img("1594007654729-407eedc4be65") },
  { id: 105, restId: 2, name: "Classic Cheese Burger", cat: "burger", desc: "Juicy patty, cheddar cheese & fresh lettuce", price: 149, oldPrice: 199, rating: 4.4, veg: false, best: true, img: img("1568901346375-23c9450c58cd") },
  { id: 106, restId: 2, name: "Veg Crunch Burger", cat: "burger", desc: "Crispy veg patty with tangy mayo & slaw", price: 119, oldPrice: 159, rating: 4.2, veg: true, img: img("1571091718767-18b5b1457add") },
  { id: 107, restId: 2, name: "Double Patty Burger", cat: "burger", desc: "Two beef-style patties, double cheese", price: 219, oldPrice: 279, rating: 4.6, veg: false, img: img("1552566626-52f8b828add9") },
  { id: 108, restId: 8, name: "BBQ Chicken Burger", cat: "burger", desc: "Smoky BBQ sauce grilled chicken patty", price: 199, oldPrice: 249, rating: 4.5, veg: false, img: img("1550547660-d9450f859349") },
  { id: 109, restId: 6, name: "Gujarati Thali", cat: "gujarati", desc: "Dal, kadhi, sabzi, roti, rice, farsan & sweet", price: 249, oldPrice: 299, rating: 4.8, veg: true, best: true, img: img("1601050690597-df0568f70950") },
  { id: 110, restId: 6, name: "Dhokla Plate", cat: "gujarati", desc: "Steamed soft dhokla with green chutney", price: 89, oldPrice: 120, rating: 4.6, veg: true, img: img("1601050690597-df0568f70950") },
  { id: 111, restId: 6, name: "Khaman Chaat", cat: "gujarati", desc: "Sprouted khaman topped with sev & chutneys", price: 99, oldPrice: 130, rating: 4.5, veg: true, img: img("1606491956689-2ea866880c84") },
  { id: 112, restId: 3, name: "Butter Chicken", cat: "punjabi", desc: "Creamy tomato gravy with tandoori chicken", price: 289, oldPrice: 349, rating: 4.7, veg: false, best: true, img: img("1631452180519-c014fe946bc7") },
  { id: 113, restId: 3, name: "Paneer Tikka Masala", cat: "punjabi", desc: "Grilled paneer in rich onion-tomato gravy", price: 249, oldPrice: 299, rating: 4.6, veg: true, img: img("1585937421612-70a008356fbe") },
  { id: 114, restId: 3, name: "Amritsari Kulcha", cat: "punjabi", desc: "Stuffed kulcha with spiced potato filling", price: 129, oldPrice: 169, rating: 4.4, veg: true, img: img("1601050690597-df0568f70950") },
  { id: 115, restId: 3, name: "Dal Makhani", cat: "punjabi", desc: "Slow-cooked black lentils with butter & cream", price: 189, oldPrice: 229, rating: 4.5, veg: true, img: img("1546069901-ba9599a7e63c") },
  { id: 116, restId: 4, name: "Veg Hakka Noodles", cat: "chinese", desc: "Wok-tossed noodles with crunchy vegetables", price: 159, oldPrice: 199, rating: 4.3, veg: true, img: img("1585032226651-759b368d7246") },
  { id: 117, restId: 4, name: "Chilli Chicken", cat: "chinese", desc: "Indo-Chinese style spicy chilli chicken", price: 219, oldPrice: 269, rating: 4.5, veg: false, best: true, img: img("1626082927389-6cd097cee6a6") },
  { id: 118, restId: 4, name: "Manchurian Dry", cat: "chinese", desc: "Crispy veg balls tossed in tangy sauce", price: 169, oldPrice: 209, rating: 4.3, veg: true, img: img("1626082927389-6cd097cee6a6") },
  { id: 119, restId: 5, name: "Masala Dosa", cat: "south-indian", desc: "Crispy dosa with spiced potato filling", price: 99, oldPrice: 130, rating: 4.7, veg: true, best: true, img: img("1630383249896-424e482df921") },
  { id: 120, restId: 5, name: "Idli Sambar", cat: "south-indian", desc: "Soft steamed idli with sambar & chutney", price: 79, oldPrice: 99, rating: 4.6, veg: true, img: img("1589301760014-d929f3979dbc") },
  { id: 121, restId: 5, name: "Uttapam", cat: "south-indian", desc: "Thick pancake loaded with onion & tomato", price: 89, oldPrice: 119, rating: 4.4, veg: true, img: img("1630383249896-424e482df921") },
  { id: 122, restId: 3, name: "Chicken Biryani", cat: "biryani", desc: "Fragrant basmati rice layered with spiced chicken", price: 259, oldPrice: 319, rating: 4.7, veg: false, best: true, img: img("1563379091339-03b21ab4a4f8") },
  { id: 123, restId: 8, name: "Mutton Biryani", cat: "biryani", desc: "Slow-cooked mutton with saffron rice", price: 329, oldPrice: 399, rating: 4.6, veg: false, img: img("1599487488170-d11ec9c172f0") },
  { id: 124, restId: 5, name: "Veg Biryani", cat: "biryani", desc: "Aromatic rice with mixed vegetables & spices", price: 179, oldPrice: 229, rating: 4.4, veg: true, img: img("1631515243349-e0cb75fb8d3a") },
  { id: 125, restId: 7, name: "White Sauce Pasta", cat: "pasta", desc: "Creamy alfredo pasta with herbs", price: 199, oldPrice: 249, rating: 4.4, veg: true, img: img("1541167760496-1628856ab772") },
  { id: 126, restId: 7, name: "Red Sauce Pasta", cat: "pasta", desc: "Classic arrabiata with fresh basil", price: 189, oldPrice: 239, rating: 4.3, veg: true, img: img("1551183053-bf91a1d81141") },
  { id: 127, restId: 10, name: "Club Sandwich", cat: "sandwich", desc: "Triple-layer sandwich with veggies & cheese", price: 129, oldPrice: 159, rating: 4.3, veg: true, img: img("1481833761820-0509d3217039") },
  { id: 128, restId: 10, name: "Grilled Cheese Sandwich", cat: "sandwich", desc: "Gooey melted cheese, buttery grilled bread", price: 99, oldPrice: 129, rating: 4.2, veg: true, img: img("1528735602780-2552fd46c7af") },
  { id: 129, restId: 9, name: "Vanilla Ice Cream Tub", cat: "icecream", desc: "Rich creamy vanilla bean ice cream", price: 149, oldPrice: 189, rating: 4.5, veg: true, img: img("1497034825429-c343d7c6a68f") },
  { id: 130, restId: 9, name: "Choco Lava Sundae", cat: "icecream", desc: "Molten chocolate cake with vanilla scoop", price: 129, oldPrice: 159, rating: 4.6, veg: true, best: true, img: img("1563805042-7684c019e1cb") },
  { id: 131, restId: 9, name: "Belgian Chocolate Cake", cat: "dessert", desc: "Rich dark chocolate layered cake slice", price: 99, oldPrice: 129, rating: 4.7, veg: true, img: img("1578985545062-69928b1d9587") },
  { id: 132, restId: 9, name: "Red Velvet Pastry", cat: "dessert", desc: "Soft red velvet with cream cheese frosting", price: 89, oldPrice: 109, rating: 4.5, veg: true, img: img("1550617931-e17a7b70dce2") },
  { id: 133, restId: 9, name: "Cappuccino", cat: "coffee", desc: "Rich espresso topped with frothy milk foam", price: 99, oldPrice: 129, rating: 4.5, veg: true, img: img("1509042239860-f550ce710b93") },
  { id: 134, restId: 9, name: "Cold Coffee", cat: "coffee", desc: "Chilled blended coffee with ice cream", price: 119, oldPrice: 149, rating: 4.6, veg: true, best: true, img: img("1517701604599-bb29b565090c") },
  { id: 135, restId: 10, name: "Masala Chai", cat: "tea", desc: "Traditional spiced Indian milk tea", price: 29, oldPrice: 39, rating: 4.6, veg: true, img: img("1571934811356-5cc061b6821f") },
  { id: 136, restId: 10, name: "Lemon Iced Tea", cat: "tea", desc: "Refreshing chilled tea with fresh lemon", price: 69, oldPrice: 89, rating: 4.3, veg: true, img: img("1499638673689-79a0b5115d87") },
  { id: 137, restId: 10, name: "Fresh Watermelon Juice", cat: "drinks", desc: "Chilled freshly squeezed watermelon juice", price: 79, oldPrice: 99, rating: 4.4, veg: true, img: img("1546173159-315724a31696") },
  { id: 138, restId: 10, name: "Mango Shake", cat: "drinks", desc: "Thick creamy mango milkshake", price: 99, oldPrice: 129, rating: 4.7, veg: true, best: true, img: img("1546039907-7fa05f864c02") },
  { id: 139, restId: 9, name: "Quinoa Salad Bowl", cat: "healthy", desc: "Protein-rich quinoa with fresh vegetables", price: 199, oldPrice: 249, rating: 4.5, veg: true, img: img("1512621776951-a57141f2eefd") },
  { id: 140, restId: 9, name: "Greek Yogurt Bowl", cat: "healthy", desc: "Greek yogurt with berries, honey & granola", price: 169, oldPrice: 199, rating: 4.4, veg: true, img: img("1490645935967-10de6ba17061") },
  { id: 141, restId: 10, name: "Pav Bhaji", cat: "street-food", desc: "Buttery mashed veggie curry with soft pav", price: 119, oldPrice: 149, rating: 4.6, veg: true, best: true, img: img("1606491956689-2ea866880c84") },
  { id: 142, restId: 10, name: "Vada Pav", cat: "street-food", desc: "Mumbai's favourite spiced potato fritter bun", price: 39, oldPrice: 49, rating: 4.5, veg: true, img: img("1606491956689-2ea866880c84") },
  { id: 143, restId: 10, name: "Paani Puri (6 pcs)", cat: "street-food", desc: "Crispy puris with tangy spiced water", price: 59, oldPrice: 79, rating: 4.7, veg: true, img: img("1606491956689-2ea866880c84") },
  { id: 144, restId: 1, name: "Pizza + Garlic Bread Combo", cat: "combo", desc: "Regular pizza with cheesy garlic bread", price: 349, oldPrice: 449, rating: 4.5, veg: true, img: img("1600891964092-4316c288032e") },
  { id: 145, restId: 2, name: "Burger + Fries + Coke Combo", cat: "combo", desc: "Classic burger with fries & chilled coke", price: 249, oldPrice: 319, rating: 4.4, veg: false, img: img("1550547660-d9450f859349") },
  { id: 146, restId: 8, name: "Chicken Seekh Kebab", cat: "punjabi", desc: "Smoky minced chicken skewers, char-grilled", price: 229, oldPrice: 279, rating: 4.5, veg: false, img: img("1544025162-d76694265947") },
  { id: 147, restId: 4, name: "Spring Rolls", cat: "chinese", desc: "Crispy fried rolls with veggie stuffing", price: 129, oldPrice: 159, rating: 4.3, veg: true, img: img("1544025162-d76694265947") },
  { id: 148, restId: 5, name: "Rava Dosa", cat: "south-indian", desc: "Crispy semolina crepe with chutney & sambar", price: 109, oldPrice: 139, rating: 4.5, veg: true, img: img("1630383249896-424e482df921") },
  { id: 149, restId: 7, name: "Margherita Pasta Bake", cat: "pasta", desc: "Oven-baked pasta with mozzarella crust", price: 229, oldPrice: 279, rating: 4.4, veg: true, img: img("1551183053-bf91a1d81141") },
  { id: 150, restId: 6, name: "Undhiyu", cat: "gujarati", desc: "Traditional mixed vegetable winter curry", price: 159, oldPrice: 199, rating: 4.7, veg: true, img: img("1601050690597-df0568f70950") }
];

const OFFERS = [
  { code: "WELCOME50", desc: "50% OFF up to ₹100 on your first order", min: 199 },
  { code: "FOODLAND20", desc: "Flat 20% OFF on orders above ₹299", min: 299 },
  { code: "FREESHIP", desc: "Free delivery on all orders above ₹199", min: 199 },
  { code: "BIGSAVE100", desc: "Flat ₹100 OFF on orders above ₹499", min: 499 },
  { code: "WEEKEND30", desc: "30% OFF this weekend, up to ₹150", min: 249 },
  { code: "COMBO10", desc: "Extra 10% OFF on combo meals", min: 149 },
  { code: "NEWUSER75", desc: "₹75 OFF for new users", min: 149 },
  { code: "SWEET25", desc: "25% OFF on desserts & ice creams", min: 99 },
  { code: "DRINKUP", desc: "Buy 2 Get 1 Free on beverages", min: 79 },
  { code: "MIDNIGHT15", desc: "15% OFF on late night orders", min: 199 },
  { code: "FAMILY150", desc: "₹150 OFF on family combo orders", min: 599 },
  { code: "STUDENT10", desc: "10% student discount everyday", min: 99 },
  { code: "BIRYANI25", desc: "25% OFF on all biryani orders", min: 179 },
  { code: "PIZZAMANIA", desc: "Flat ₹80 OFF on pizza orders", min: 349 },
  { code: "SOUTH15", desc: "15% OFF on South Indian tiffins", min: 129 },
  { code: "GUJJU20", desc: "20% OFF on Gujarati thalis & farsan", min: 199 },
  { code: "MONSOON50", desc: "₹50 OFF during rainy days special", min: 249 },
  { code: "FIRSTAPP", desc: "Extra 10% OFF on your first app order", min: 149 },
  { code: "LOYAL100", desc: "₹100 OFF for loyal customers, 10+ orders", min: 399 },
  { code: "HEALTHY10", desc: "10% OFF on Healthy Kitchen bowls & salads", min: 179 }
];

const REVIEWS = [
  { name: "Aarav Shah", rating: 5, comment: "Food arrived hot and fresh, packaging was excellent. My go-to app now!", avatar: "https://i.pravatar.cc/100?img=11" },
  { name: "Priya Mehta", rating: 5, comment: "Loved the Gujarati thali, tasted just like home-cooked food.", avatar: "https://i.pravatar.cc/100?img=12" },
  { name: "Rohan Patel", rating: 4, comment: "Delivery was quick, rider was polite. Slightly late once but overall great.", avatar: "https://i.pravatar.cc/100?img=13" },
  { name: "Sneha Joshi", rating: 5, comment: "The live tracking feature is so accurate, knew exactly when to expect my order.", avatar: "https://i.pravatar.cc/100?img=14" },
  { name: "Kunal Desai", rating: 4, comment: "Great variety of restaurants, prices are reasonable with good offers.", avatar: "https://i.pravatar.cc/100?img=15" },
  { name: "Ananya Iyer", rating: 5, comment: "Best biryani I've had delivered, extremely well packed and generous portion.", avatar: "https://i.pravatar.cc/100?img=16" },
  { name: "Devansh Trivedi", rating: 4, comment: "App is smooth and easy to navigate, checkout process is quick.", avatar: "https://i.pravatar.cc/100?img=17" },
  { name: "Meera Nair", rating: 5, comment: "Customer support resolved my issue within minutes, very impressed.", avatar: "https://i.pravatar.cc/100?img=18" },
  { name: "Yash Chauhan", rating: 4, comment: "Pizza was delicious and still hot upon arrival. Will order again.", avatar: "https://i.pravatar.cc/100?img=19" },
  { name: "Ritika Bhatt", rating: 5, comment: "Coupons actually work and save real money, unlike other apps.", avatar: "https://i.pravatar.cc/100?img=20" },
  { name: "Om Solanki", rating: 4, comment: "Wide range of South Indian options, dosa was crispy and fresh.", avatar: "https://i.pravatar.cc/100?img=21" },
  { name: "Diya Kapadia", rating: 5, comment: "Dark mode looks amazing and the whole app feels premium.", avatar: "https://i.pravatar.cc/100?img=22" },
  { name: "Aryan Vora", rating: 5, comment: "Rider called before arriving, food was still warm. Excellent service.", avatar: "https://i.pravatar.cc/100?img=23" },
  { name: "Kavya Rana", rating: 4, comment: "The invoice download feature is handy for my expense tracking.", avatar: "https://i.pravatar.cc/100?img=24" },
  { name: "Nirav Thakkar", rating: 5, comment: "Ordered for a family get-together, everything was perfect and on time.", avatar: "https://i.pravatar.cc/100?img=25" },
  { name: "Ishita Pandya", rating: 4, comment: "Healthy Kitchen's salads are fresh and generously portioned.", avatar: "https://i.pravatar.cc/100?img=26" },
  { name: "Vivaan Shukla", rating: 5, comment: "Fastest delivery I've experienced, only 18 minutes for street food!", avatar: "https://i.pravatar.cc/100?img=27" },
  { name: "Anika Gohil", rating: 5, comment: "Loved being able to track my rider live on the map, felt very transparent.", avatar: "https://i.pravatar.cc/100?img=28" },
  { name: "Reyansh Bhavsar", rating: 4, comment: "Good app overall, would love more payment options for wallets.", avatar: "https://i.pravatar.cc/100?img=29" },
  { name: "Pari Oza", rating: 5, comment: "The wishlist feature helps me reorder my favourite dishes instantly.", avatar: "https://i.pravatar.cc/100?img=30" },
  { name: "Karan Rathod", rating: 5, comment: "BBQ House never disappoints, kebabs are always juicy and fresh.", avatar: "https://i.pravatar.cc/100?img=31" },
  { name: "Tanya Ghosh", rating: 4, comment: "Ordered Chinese food and it arrived hot with all condiments included.", avatar: "https://i.pravatar.cc/100?img=32" },
  { name: "Harsh Modi", rating: 5, comment: "Dark mode plus smooth animations make this app a joy to use daily.", avatar: "https://i.pravatar.cc/100?img=34" },
  { name: "Simran Kaur", rating: 5, comment: "The invoice and order history make expense tracking effortless for me.", avatar: "https://i.pravatar.cc/100?img=35" },
  { name: "Dev Malhotra", rating: 4, comment: "Great combo deals, saved a lot ordering for my whole team at office.", avatar: "https://i.pravatar.cc/100?img=36" },
  { name: "Bhavya Parekh", rating: 5, comment: "Rider tracking is spot on, arrived exactly at the predicted time.", avatar: "https://i.pravatar.cc/100?img=37" },
  { name: "Aditi Sharma", rating: 4, comment: "Loved the OTP verification flow, felt secure signing up.", avatar: "https://i.pravatar.cc/100?img=38" },
  { name: "Manav Jain", rating: 5, comment: "Ordered a Gujarati thali for my parents, they said it tasted authentic.", avatar: "https://i.pravatar.cc/100?img=39" },
  { name: "Zara Khan", rating: 5, comment: "The whole checkout process took less than a minute, super smooth.", avatar: "https://i.pravatar.cc/100?img=40" }
];

// Attach a global error fallback for all images rendered from data
document.addEventListener("error", function (e) {
  const t = e.target;
  if (t && t.tagName === "IMG" && !t.dataset.fallbackApplied) {
    t.dataset.fallbackApplied = "true";
    t.src = fallbackImg(encodeURIComponent(t.alt || "food"), 600, 400);
  }
}, true);
