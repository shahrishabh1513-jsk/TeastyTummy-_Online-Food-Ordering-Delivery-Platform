// Honest and Havmor names come from their public pages. Other brands are samples. ALL PRICES ARE DEMO PRICES.
const catalog = {
honest: [
['Starters',220,'Paneer tikka','Paneer Tikka|Paneer Pudina Tikka|Veg Spring Roll|Crispy Veg Salt N Pepper|Hariyali Kabab'],
['Pizza',240,'Pizza','Italian Pizza|Double Cheese Pizza|Margherita Pizza|Mushroom N Onion Pizza|Cheese Baked Pizza|Honest Special Pizza|Cheese Burst Pizza|Tandoori Paneer Pizza|Pizza Manali|Pizza Mellimo|Tabasco Pizza|Masala Grill Pizza'],
['Baked dishes',230,'Pasta','Baked Macaroni with Pineapple|Baked Spaghetti|Veg Alu Gratin|Burmese Spaghetti|Baked Macaroni'],
['Sandwiches',110,'Sandwich','Honest Sp. Club Sandwich|Veg Cheese Sandwich|Cheese Jam Sandwich|Cheese Chutney Sandwich|Cheese Sandwich|Veg Sandwich|Jam Sandwich|Aloo Mutter Sandwich|Bread Butter Sandwich|Chutney Sandwich|Masala Cheese Toast|Cheese Toast|Sweet Corn Toast|Garlic Toast'],
['Chaat and snacks',90,'Chaat','Bhel|Cheese Bhel|Sev Puri|Cheese Sev Puri|Pani Puri|Dahi Bataka Puri|Chutney Puri|French Fries'],
['Papad, raita and salad',70,'Papadam','Roasted Papad|Fried Papad|Honest Sp. Masala Papad|Punjabi Masala Papad|Pineapple Raita|Boondi Raita|Veg Raita|Plain Curd|Green Salad|Tomato Salad|Sliced Onion Plate'],
['Pasta',210,'Pasta','Aglio Olio|Alfredo Penne|Arrabiata Penne|Creamy Pesto Pasta'],
['Bhaji pav',160,'Pav bhaji','Bhaji Pav|Jain Bhaji Pav|Swaminarayan Bhaji Pav|Farali Bhaji|Sp. Bhaji Pav|Olive Oil Bhaji Pav|Paneer Bhaji Pav|Tomato Bhaji Pav|Boil Bhaji Pav|Less Spicy Bhaji Pav|Masala Pav Bhaji Wala|Masala Pav Dry|Only Bhaji|Only Boil Bhaji|Lasan ni Chutney|Extra Pav Single|Extra Pav Double|Bhaji with Masala Pav'],
['Pulav and rice',170,'Pilaf','Tawa Pulav|Jain Pulav|Swaminarayan Pulav|Sp. Pulav|Olive Oil Pulav|Boiled Veg Pulav|Kashmiri Pulav|Hyderabadi Biryani|Veg Biryani|Veg Pulav|Pease Pulav|Jeera Rice|Steamed Rice'],
['Dosa and uttapam',150,'Dosa','Honest Special Dosa|Bhajiwala Dosa|Palak Paneer Dosa|Paneer Bhurji Dosa|Gwalior Dosa|Masala Dosa|Plain Dosa|Rava Plain Dosa|Paper Plain Dosa|Mysore Plain Dosa|Rava Masala Dosa|Rava Onion Plain Dosa|Rava Onion Masala Dosa|Paper Masala Dosa|Mysore Masala Dosa|Spring Dosa|Mix Uttapam|Onion Uttapam|Tomato Uttapam|Masala Uttapam|Plain Uttapam'],
['Chinese',190,'Chow mein','Paneer Chilly|Chinese Bhel|Veg Manchurian|Veg American Chopsuey|Crispy Babycorn Chilly|Veg Chowmein|Schezwan Noodles|Veg Mushroom Noodles|Veg Hakka Noodles|Chilly Garlic Noodles|Manchurian Noodles|Mushroom Fried Rice|Schezwan Fried Rice|Veg Fried Rice|Manchurian Fried Rice|Veg Hot Garlic Sauce'],
['Meals',260,'Thali','Punjabi Thali|Sp. Punjabi Thali|Makke Di Roti Sarson Da Saag|Dal Khichdi with Curd|Palak Khichdi with Curd|Veg Dum Biryani|Chana Puri|Chur Chur Naan'],
['Soup',120,'Soup','Sweet Corn Cheese Soup|Tomato Corn Cheese Soup|Minestrone Soup|Hot & Sour Soup|Manchow Soup|Veg Sweet Corn Soup|Cream of Veg Soup|Cream of Tomato Soup|Veg Clear Soup'],
['Main course',240,'Indian cuisine','Veg Kheema|Veg Khada Masala|Khoya Kaju|Kashmiri Kofta|Malai Kofta|Honest Hungama Vegetable|Honest Special Vegetable|Paneer Mushroom|Dal Makhani|Cheese Butter Masala|Paneer Tikka Masala|Paneer Tawa Masala|Paneer Butter Masala|Paneer Makhani|Paneer Lababdar|Paneer Khada Masala|Corn Tomato Capsicum|Veg Makhanwala|Veg Kolhapuri|Veg Jalfrezi|Dum Aloo|Paneer Kadai|Paneer Adraki|Paneer Bhurji|Balti Paneer|Paneer Takatak|Paneer Angoori|Paneer Pasanda|Mutter Paneer|Paneer Handi|Mushroom Masala|Mushroom Babycorn|Veg Kofta|Veg Handi|Veg Kadai|Vegetable Jaipuri|Diwani Handi|Gobi Masala|Aloo Mutter|Aloo Lasaniya|Chana Masala|Paneer Lasaniya|Shahi Paneer|Nargis Kofta|Palak Paneer|Vegetable Hyderabadi|Palak Corn Capsicum|Mutter Palak|Sarson ka Saag|Aloo Palak|Paneer Malai|Navratna Korma|Methi Mutter Malai|Dal Fry|Dal Tadka'],
['Breads',60,'Naan','Plain Roti|Butter Roti|Missi/Makai Roti|Plain Paratha/Naan/Kulcha|Butter Paratha/Naan/Kulcha|Stuffed Paratha/Naan/Kulcha|Cheese Naan|Garlic Naan|Cheese Chilly Naan|Extra Puri'],
['Drinks and shakes',100,'Milkshake','Mosambi Juice|Pineapple Juice|Ganga Jamuna Juice|Black Grapes Juice|Apple Juice|Dadam Juice|Cocktail Juice|Water Melon Juice|Kaju Anjeer Shake|Kesar Pista Shake|Dry Fruit Shake|Butter Scotch Shake|Strawberry Shake|Pineapple Shake|Cold Coffee|Chocolate Shake|Chikoo Shake|Vanilla Shake|Falooda|Masala Chas|Lassi|Mango Lassi|Water Bottle|Aerated Water|Fresh Lemon Water|Fresh Lemon Soda|Tea|Coffee'],
['Ice cream',90,'Ice cream','Rajbhog|Kesar Pista|Butter Scotch|Kaju Draksh|Chocolate|Strawberry|Pineapple|Vanilla']],
havmor: [['Ice cream',60,'Ice cream','Shark Ice Pops Candy|Watermelon Ice Pops Candy|Choco Brownie Sundae|Vanilla Ice Cream|Yoghurt Berry Krunch|Choco Vanilla Krunch|Choco Berry Krunch|Mahabaleshwar Strawberry|Biscotti'],['Shakes',130,'Milkshake','Rajbhog Ice Cream Shake|Cookie and Cream Shake|Hazelnut Shake']],
dominos: [['Meal for 1 (pizza + Pepsi)',229,'Pizza','Margherita=149|Achari Do Pyaza=199|Corn n Cheese Paratha Pizza=199|Double Cheese Margherita|Fresh Veggie|Cheese n Tomato|Cheese n Corn|Paneer Paratha Pizza|Farmhouse=279|Mexican Green Wave=279|Peppy Paneer=279|Veggie Paradise=279|Paneer Makhani=319|Deluxe Veggie=319|Indi Tandoori Paneer=319|Veg Extravaganza=319|The 4 Cheese Pizza=359|Chicken Sausage|Keema Do Pyaza=269|Pepper Barbecue Chicken=269'],
['Sides',109,'Garlic bread','Garlic Breadsticks|Stuffed Garlic Bread=159|Paneer Tikka Stuffed Garlic Bread=169|Chicken Pepperoni Stuffed Garlic Bread=169|Veg Zingy Parcel=45|Chicken Zingy Parcel=55|Classic Veg Burger Pizza=109|Premium Veg Burger Pizza=139|Classic Non Veg Burger Pizza=149|Roasted Chicken Wings=169|Chicken Meatballs=149|Potato Cheese Shots=79|Crinkle Fries=69|Crunchy Strips=69'],
['Pasta',139,'Pasta','Creamy Tomato Pasta|Tikka Masala Pasta|Cheesy Jalapeno Pasta'],
['Desserts',109,'Chocolate brownie','Red Velvet Lava Cake=139|Choco Lava Cake|Butterscotch Mousse Cake|Brownie Fantasy=79'],
['Beverages',65,'Soft drink','Thirsteez=89|Pepsi|7 Up|Mirinda|Mountain Dew']],
'pizza-hut': [['Pizza',229,'Pizza','Margherita|Veggie Supreme|Tandoori Paneer|Corn n Cheese'],['Sides',149,'Garlic bread','Garlic Bread|Cheesy Garlic Bread']],
'la-pinoz': [['Pizza',219,'Pizza','Margherita|7 Cheesy Pizza|Paneer Makhani|Mexican Green Wave'],['Sides',139,'Garlic bread','Garlic Bread|Cheese Dip']],
'burger-king': [['Burgers',119,'Hamburger','Veg Whopper|Crispy Veg Burger|Paneer King|Chicken Whopper'],['Sides',99,'French fries','Fries|Peri Peri Fries']],
mcdonalds: [['Burgers',109,'Hamburger','McAloo Tikki|McVeggie|McSpicy Paneer|McChicken'],['Sides',99,'French fries','Fries|Piri Piri Fries']],
kfc: [['Chicken',249,'Fried chicken','Hot & Crispy Chicken|Popcorn Chicken|Hot Wings|Zinger Burger'],['Sides',99,'French fries','Fries']],
subway: [['Toasted subs',229,'Submarine sandwich','Tuna Sandwich|Chicken Meatball Salad|Chilli Bean Patty Sandwich|Veg Shammi Sandwich'],['Subs and wraps',219,'Submarine sandwich','Veggie Delite|Paneer Tikka Sub|Aloo Patty Sub|Chicken Teriyaki Sub|Paneer Tikka Wrap']],
'taco-bell': [['Tacos',129,'Taco','Soft Taco Veg|Crunchy Taco Veg|Cheesy Double Decker Taco Veg|Soft Taco Chicken|Crunchy Taco Chicken|Naked Chicken Taco|Chalupa Veg|Chalupa Chicken'],
['Burritos',179,'Burrito','The Burrito Veg|The Burrito Non Veg|Tikka Masala Burrito Veg|Tikka Masala Burrito Non Veg|7 Layer Burrito Veg|7 Layer Burrito Non Veg|Sriracha Burrito Veg|Sriracha Burrito Non Veg'],
['Specialties',189,'Quesadilla','Vegstar Wrap|Chickstar Wrap|Cheesy Gordita Veg|Cheesy Gordita Chicken|Cheese Quesadilla|Fajita Veggie Quesadilla|Chicken Quesadilla|Bell Rice Bowl Veg|Bell Rice Bowl Non Veg'],
['Meals and boxes',329,'Taco','2 Taco Meal Veg|2 Taco Meal Non Veg|7 Layer Veg Burrito Meal|Veg Chalupa Meal|Big Bell Box Veg|Big Bell Box Non Veg'],
['Sides',149,'Nachos','Mexican Fries Veg|Nachos & Salsa Veg|Loaded Nachos Veg|Loaded Nachos Non Veg|Loaded Fries Veg|Cheesy Nachos Veg|Crispy Chicken Strips|Crispy Chicken Nachos'],
['Desserts and drinks',99,'Milkshake','Cinnamon Twist|Chocodilla|Choco Caramel Tostadas|Chocolate Shake|Caramel Shake|Mango Shake|Cookie Crumble Shake|Lemon Freeze']],
starbucks: [['Coffee',290,'Latte','Caffè Latte|Cappuccino|Caffè Mocha|Americano|Java Chip Frappuccino'],['Bakes',220,'Muffin','Chocolate Muffin|Blueberry Muffin']],
'tea-post': [['Chai',30,'Masala chai','Ginger Tea|Ginger Elaichi Tea|Indian Masala Tea|Elaichi Tea|Pudina Elaichi Tea|Gud Wali Chai|Zafran Tea|Black Tea|Green Tea|Kavo'],
['Coffee',60,'Coffee','Black Coffee|Hot Coffee|Filter Coffee|Hot Coffee Hazelnut'],
['Cold drinks',110,'Iced coffee','Classic Cold Coffee|Irish Cold Coffee|Mocha Cold Coffee|Masala Lemonade|Mojito Cooler|Kala Khatta|Lemon Iced Tea|Peach Iced Tea'],
['Shakes',130,'Milkshake','Chocolate Shake|Strawberry Shake|Mango Shake|Oreo Shake|Tiramisu Cheesecake Shake'],
['Desi nasta',80,'Poha','Poha|Upma|Mini Samosa|Mini Kachori|Punjabi Samosa|Thepla|Sabudana Vada|Handvo'],
['Bites and puffs',70,'Puff pastry','Maska Bun|Chocolate Maska Bun|Veggie Fingers|Veg Puff|Cheese Puff'],
['Sandwiches and snacks',120,'Sandwich','Jam Butter Sandwich|Cheese Chilli Sandwich|Paneer Sandwich|French Fries Salted|Peri Peri French Fries|Cheese Garlic Bread|Masala Noodles|Schezwan Noodles']]
};
const menuItems = Object.entries(catalog).flatMap(([brand, sections]) => {
  let n = 0;
  return sections.flatMap(([section, price, photo, names]) =>
    names.split('|').map(entry => { const [name, own] = entry.split('='); return {id: `${brand}-${++n}`, brand, name, price: Number(own) || price, section, photo, image: ''}; }));
});
const brandPhoto = slug => catalog[slug][0][2];
// Veg only: remove meat, fish and likely egg items
for(let i=menuItems.length;i--;)if(/chicken|chickstar|keema|tuna|pepperoni|non veg|meat|wings|muffin|red velvet|mousse/i.test(menuItems[i].name))menuItems.splice(i,1);
[['kfc','Burgers',169,'Veg Zinger Burger'],['kfc','Sides',139,'Veg Strips'],['kfc','Meals',189,'Veg Rice Bowl'],['starbucks','Food',260,'Paneer Tikka Sandwich']].forEach(([brand,section,price,name],n)=>menuItems.push({id:brand+'-x'+n,brand,section,price,name,photo:section,image:''}));
catalog.kfc[0][2]='French fries';
const kinds=[ // match, photo title, description, portion
[/shake|frappu|falooda/i,'Milkshake','Thick, chilled and creamy, blended to order.','350 ml'],
[/juice|lemon|soda|pepsi|7 up|mirinda|dew|thirst|water|mojito|khatta|iced|freeze/i,'Lemonade','A cold, refreshing drink to go with your meal.','300 ml'],
[/lassi|chas/i,'Lassi','Cool curd drink, churned smooth.','300 ml'],
[/coffee|latte|cappuccino|mocha$|americano/i,'Latte','Freshly brewed coffee with a rich aroma.','240 ml'],
[/tea|chai|kavo/i,'Masala chai','Hot and fragrant, brewed with care.','1 cup, 150 ml'],
[/ice cream|sundae|krunch|candy|biscotti|rajbhog|kesar|butter ?scotch|kaju draksh|^(chocolate|strawberry|pineapple|vanilla)$/i,'Ice cream','A sweet, frosty scoop to finish on.','1 serving, 100 ml'],
[/cake|brownie|twist|chocodilla|tostada/i,'Chocolate brownie','Warm, sweet and made for sharing, or not.','1 piece'],
[/dosa/i,'Dosa','Crisp rice and lentil crepe with sambar and chutney.','1 dosa'],
[/uttapam/i,'Uttapam','Soft, thick rice pancake with toppings.','1 piece'],
[/bhaji/i,'Pav bhaji','Buttery mashed vegetable curry with soft pav.','1 plate, 2 pav'],
[/pulav|biryani|rice|khichdi/i,'Pilaf','Fragrant rice cooked with vegetables and spices.','1 bowl, 350 g'],
[/soup/i,'Soup','Hot, comforting soup made with vegetables.','1 bowl, 250 ml'],
[/noodle|chowmein|chopsuey|manchurian|chilly$|chinese/i,'Chow mein','Indo-Chinese favourite with bold sauces.','1 plate'],
[/pasta|penne|spaghetti|macaroni|aglio|gratin/i,'Pasta','Pasta tossed in a flavourful sauce.','1 bowl, 250 g'],
[/garlic bread|breadstick|parcel/i,'Garlic bread','Golden, buttery bread with garlic and herbs.','4 pieces'],
[/pizza|margherita|farmhouse|veggie paradise|mexican green|peppy|deluxe|extravaganza|cheese n |7 cheesy|double cheese|fresh veggie|veggie supreme|corn n|paneer makhani$|tandoori paneer$/i,'Pizza','Cheesy, oven-baked pizza with vegetarian toppings.','Regular, 7 inch'],
[/sandwich|toast|sub\b|delite/i,'Sandwich','Layered fillings and sauces in fresh bread.','1 sandwich'],
[/burger|whopper|tikki|mcveggie|mcspicy|paneer king/i,'Hamburger','Crisp veg patty, fresh salad and sauce in a soft bun.','1 burger'],
[/fries|potato|strips/i,'French fries','Crisp, hot and lightly salted.','Medium, 110 g'],
[/taco|chalupa/i,'Taco','Crunchy or soft shell with beans, salsa and greens.','1 taco'],
[/burrito|wrap|gordita|quesadilla/i,'Burrito','A hearty wrap packed with veg filling and cheese.','1 wrap'],
[/nacho/i,'Nachos','Corn chips with salsa and cheesy toppings.','1 box'],
[/puri|bhel|chaat/i,'Chaat','Tangy, spicy and crunchy street-style chaat.','1 plate'],
[/samosa|kachori|vada|puff|bun|poha|upma|thepla|handvo|fingers/i,'Samosa','A classic Indian snack, served warm.','1 plate'],
[/roti|naan|paratha|kulcha|puri$/i,'Naan','Freshly cooked bread, perfect with curry.','1 piece'],
[/papad|raita|salad|curd|onion plate/i,'Raita','A light side that rounds off the meal.','1 bowl'],
[/thali|meal|box|saag/i,'Thali','A filling combination meal.','Serves 1'],
[/tikka|kabab|spring roll|crispy/i,'Paneer tikka','Crispy, spiced starter, hot from the kitchen.','6 pieces'],
[/paneer|veg|aloo|dal|gobi|mushroom|chana|kofta|korma|kaju|mutter/i,'Indian cuisine','Slow-cooked curry with home-style spices.','1 bowl, serves 2']];
menuItems.forEach(i=>{const k=kinds.find(k=>k[0].test(i.name))||[0,i.photo,'Vegetarian favourite, freshly prepared.','1 serving'];
  i.photo=k[1];i.desc=`${i.name}: ${k[2]}`;i.size=k[3];});

// Image numbers refer to the two local food photo sheets, read in row order.
const photosFor = {
  Pizza:0,Hamburger:1,Sandwich:2,Taco:3,'French fries':4,Latte:5,'Masala chai':6,
  'Pav bhaji':10,'Ice cream':11,Pasta:12,Dosa:13,Uttapam:13,'Chow mein':14,
  'Indian cuisine':15,Milkshake:16,Lemonade:17,'Chocolate brownie':18,Naan:19,Chaat:20,
  Samosa:21,'Paneer tikka':22,Pilaf:23,Thali:24,Soup:26,Nachos:27,Burrito:28,
  Raita:29,'Garlic bread':30,Lassi:31
};
const brandTiles=[0,1,2,3,4,5,6,7,8,9,10,11];
for(const dish of menuItems){
  const n=dish.name, s=dish.section;
  let tile=photosFor[dish.photo]??15;
  if(s==='Pizza'||s.includes('pizza +')||/pizza/i.test(n))tile=/paneer|tandoori/i.test(n)?9:/margherita/i.test(n)?0:7;
  if(s==='Main course')tile=15;
  if(s==='Dosa and uttapam')tile=13;
  if(s==='Bhaji pav')tile=10;
  if(s==='Baked dishes')tile=12;
  if(s==='Breads')tile=19;
  if(s==='Papad, raita and salad')tile=29;
  if(s==='Soup')tile=26;
  if(s==='Starters')tile=22;
  if(s==='Pulav and rice'||/rice bowl/i.test(n))tile=23;
  if(s==='Tacos')tile=3;
  if(s==='Ice cream')tile=11;
  if(s==='Shakes'||/cold coffee|frappu/i.test(n))tile=16;
  if(s==='Burgers'||/zinger/i.test(n))tile=1;
  if(s==='Coffee'&&!/frappu/.test(n.toLowerCase()))tile=5;
  if(s==='Chai')tile=6;
  if(s==='Sandwiches'||/sandwich/i.test(n))tile=dish.brand==='subway'?2:25;
  if(/fries/i.test(n))tile=4;
  if(/strips|shots|crispy|fingers/i.test(n)&&s!=='Burgers')tile=8;
  if(/biryani|pulav|fried rice/i.test(n))tile=23;
  if(/chilly garlic noodles/i.test(n))tile=14;
  if(/garlic bread|garlic toast/i.test(n))tile=30;
  if(/wrap|burrito|quesadilla/i.test(n))tile=28;
  if(/nacho/i.test(n))tile=27;
  if(/pasta/i.test(n))tile=12;
  dish.tile=tile;
  if(photosFor[dish.photo]!==tile && ![7,9,25].includes(tile)){
    dish.size='1 serving'; dish.desc=dish.section+' · '+dish.name;
  }
  dish.desc=dish.desc.replace(n+': ','');
}
if(typeof module!=='undefined') module.exports=menuItems;
