// Sample inventory. Prices use lakh rupees. Newest entries appear first.
const cities = ['Mohali','Zirakpur','Panchkula','Kharar','New Chandigarh','Derabassi'];
const types = ['Flats','Independent houses','Villas','Plots'];
const stages = ['Ready to Move','Under Construction','New Launch'];
const budgets = ['Under ₹30 Lac','₹30–50 Lac','₹50–75 Lac','₹75 Lac–1 Cr','₹1–2 Cr','Above ₹2 Cr'];
const properties = [
  [7,3,0,46,2,1125,'new',0,'2 baths'],
  [6,4,0,92,3,1680,'pool',1,'Parking'],
  [5,0,1,165,4,2450,'house',2,'Garden'],
  [4,5,0,68,3,1540,'flat',0,'2 baths'],
  [3,0,0,75,3,1450,'flat',0,'2 baths · Parking',true],
  [2,1,2,125,4,2850,'villa',0,'4 baths · Garden',true],
  [1,2,3,48,0,250,'plot',0,'East facing',true],
  [25, 5, 1, 74, 3, 1650, "house", 0, "3 baths · Parking"],
  [24, 4, 0, 115, 3, 1950, "flat", 2, "3 baths · Parking"],
  [23, 3, 1, 82, 3, 1750, "house", 0, "3 baths"],
  [22, 2, 2, 320, 5, 4200, "villa", 2, "5 baths · Garden"],
  [21, 1, 3, 58, 0, 200, "plot", 0, "Corner plot"],
  [20, 0, 0, 69, 2, 1320, "pool", 1, "2 baths · Parking"],
  [19, 5, 0, 42, 2, 1050, "new", 1, "2 baths"],
  [18, 4, 2, 190, 4, 2900, "villa", 1, "4 baths · Parking"],
  [17, 3, 3, 39, 0, 150, "plot", 2, "Park facing"],
  [16, 2, 1, 285, 5, 3600, "house", 0, "5 baths · Garden"],
  [15, 1, 1, 98, 3, 1850, "house", 0, "3 baths · Parking"],
  [14, 0, 2, 245, 4, 3200, "villa", 1, "4 baths · Garden"],
  [13, 5, 3, 26, 0, 110, "plot", 0, "East facing"],
  [12, 4, 3, 72, 0, 180, "plot", 2, "Corner plot"],
  [11, 3, 0, 28, 1, 650, "flat", 0, "1 bath"],
  [10, 2, 0, 88, 3, 1600, "new", 1, "3 baths"],
  [9, 1, 0, 54, 2, 1180, "pool", 0, "2 baths"],
  [8, 0, 0, 62, 2, 1210, "flat", 0, "2 baths · Parking"]
].map(([id,c,t,price,bhk,area,image,s,extra,featured])=>({
  id,city:cities[c],type:types[t],price,bhk,area,image,stage:stages[s],extra,featured,
  title:(bhk?bhk+' BHK ':'Residential ')+['flat','kothi','villa','plot'][t]
}));

const propertyUrls = {"7": "2-bhk-flat-in-kharar-7.html", "6": "3-bhk-flat-in-new-chandigarh-6.html", "5": "4-bhk-kothi-in-mohali-5.html", "4": "3-bhk-flat-in-derabassi-4.html", "3": "3-bhk-flat-in-mohali-3.html", "2": "4-bhk-villa-in-zirakpur-2.html", "1": "residential-plot-in-panchkula-1.html", "8": "2-bhk-flat-in-mohali-8.html", "9": "2-bhk-flat-in-zirakpur-9.html", "10": "3-bhk-flat-in-panchkula-10.html", "11": "1-bhk-flat-in-kharar-11.html", "12": "residential-plot-in-new-chandigarh-12.html", "13": "residential-plot-in-derabassi-13.html", "14": "4-bhk-villa-in-mohali-14.html", "15": "3-bhk-kothi-in-zirakpur-15.html", "16": "5-bhk-kothi-in-panchkula-16.html", "17": "residential-plot-in-kharar-17.html", "18": "4-bhk-villa-in-new-chandigarh-18.html", "19": "2-bhk-flat-in-derabassi-19.html", "20": "2-bhk-flat-in-mohali-20.html", "21": "residential-plot-in-zirakpur-21.html", "22": "5-bhk-villa-in-panchkula-22.html", "23": "3-bhk-kothi-in-kharar-23.html", "24": "3-bhk-flat-in-new-chandigarh-24.html", "25": "3-bhk-kothi-in-derabassi-25.html"};
