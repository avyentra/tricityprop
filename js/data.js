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
  [1,2,3,48,0,250,'plot',0,'East facing',true]
].map(([id,c,t,price,bhk,area,image,s,extra,featured])=>({
  id,city:cities[c],type:types[t],price,bhk,area,image,stage:stages[s],extra,featured,
  title:(bhk?bhk+' BHK ':'Residential ')+['flat','kothi','villa','plot'][t]
}));

const propertyUrls = {"7": "2-bhk-flat-in-kharar-7.html", "6": "3-bhk-flat-in-new-chandigarh-6.html", "5": "4-bhk-kothi-in-mohali-5.html", "4": "3-bhk-flat-in-derabassi-4.html", "3": "3-bhk-flat-in-mohali-3.html", "2": "4-bhk-villa-in-zirakpur-2.html", "1": "residential-plot-in-panchkula-1.html"};
