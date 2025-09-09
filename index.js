const express = require('express');
const cors = require('cors');

const app = express();
const allowedOrigins = [
  'http://localhost:3000',
  "https://hospital-finder-sandy.vercel.app"
]
app.use(cors({
  origin: function(origin, callback){
    if(!origin || allowedOrigins.includes(origin)){
      callback(null, true);
    }else {
      callback(new Error('Not allowd by CORS'))
    }
  }
}));
app.use(express.json());

const hospitals = [
  {
    name: "Apollo Hospital",
    specialists: 25,
    distance: "Mumbai",
    city: "Mumbai",
    address: "Apollo Hospital, Mumbai, India",
    image: "https://images.unsplash.com/photo-1626315869436-d6781ba69d6e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG9zcGl0YWwlMjBidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    diseases: {
      appendicitis: 50000,
      dengue_fever: 25000,
      gallbladder_removal: 70000,
      diabetes: 60000,
      covid: 30000,
    },
    rating: 4.5,
    serviceHours: "24 Hours",
    govtScheme: "Ayushman Bharat",
  },
  {
    name: "Fortis Hospital",
    specialists: 18,
    distance: "Delhi",
    city: "Delhi",
    address: "Fortis Hospital, Delhi, India",
    image: "https://plus.unsplash.com/premium_photo-1682130157004-057c137d96d5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG9zcGl0YWx8ZW58MHx8MHx8fDA%3D",
    diseases: {
      appendicitis: 60000,
      coronary_artery_disease: 200000,
      gallbladder_removal: 85000,
      diabetes: 72000,
      covid: 35000,
    },
    rating: 4.2,
    serviceHours: "24 Hours",
    govtScheme: "No",
  },
  {
    name: "Max Super Speciality Hospital",
    specialists: 20,
    distance: "Delhi",
    city: "Delhi",
    address: "Max Super Speciality Hospital, Delhi, India",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG9zcGl0YWx8ZW58MHx8MHx8fDA%3D",
    diseases: {
      appendicitis: 55000,
      dengue_fever: 20000,
      coronary_artery_disease: 250000,
      diabetes: 67000,
      covid: 32000,
    },
    rating: 4.0,
    serviceHours: "24 Hours",
    govtScheme: "Ayushman Bharat",
  },
  {
    name: "Narayana Health",
    specialists: 22,
    distance: "Bangalore",
    city: "Bangalore",
    address: "Narayana Health, Bangalore, India",
    image: "https://plus.unsplash.com/premium_photo-1681843129112-f7d11a2f17e3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aG9zcGl0YWx8ZW58MHx8MHx8fDA%3D",
    diseases: {
      appendicitis: 40000,
      coronary_artery_disease: 150000,
      dengue_fever: 12000,
      diabetes: 58000,
      covid: 28000,
    },
    rating: 4.3,
    serviceHours: "24 Hours",
    govtScheme: "Ayushman Bharat",
  },
  {
    name: "AIIMS Delhi",
    specialists: 30,
    distance: "Delhi",
    city: "Delhi",
    address: "AIIMS Hospital, Delhi, India",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG9zcGl0YWx8ZW58MHx8MHx8fDA%3D",
    diseases: {
      dengue_fever: 15000,
      gallbladder_removal: 40000,
      diabetes: 62000,
      covid: 31000,
    },
    rating: 4.7,
    serviceHours: "24 Hours",
    govtScheme: "Ayushman Bharat",
  },
  {
    name: "Manipal Hospital",
    specialists: 16,
    distance: "Bangalore",
    city: "Bangalore",
    address: "Manipal Hospital, Bangalore, India",
    image: "https://plus.unsplash.com/premium_photo-1682130157004-057c137d96d5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aG9zcGl0YWx8ZW58MHx8MHx8fDA%3D",
    diseases: {
      dengue_fever: 20000,
      gallbladder_removal: 75000,
      diabetes: 54000,
      covid: 29000,
    },
    rating: 4.3,
    serviceHours: "24 Hours",
    govtScheme: "No",
  },
  {
    name: "Medanta Hospital",
    specialists: 20,
    distance: "Gurgaon",
    city: "Gurgaon",
    address: "Medanta Hospital, Gurgaon, India",
    image: "https://images.unsplash.com/photo-1586773860383-dab5f3bc1bcc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhvc3BpdGFsJTIwYnVpbGRpbmd8ZW58MHx8MHx8fDA%3D",
    diseases: {
      coronary_artery_disease: 180000,
      diabetes: 80000,
      covid: 35000,
    },
    rating: 4.6,
    serviceHours: "24 Hours",
    govtScheme: "No",
  },
  {
    name: "Government Medical College Hospital",
    specialists: 14,
    distance: "Sambhajinagar",
    city: "Sambhajinagar",
    address: "Government Medical College Hospital, Sambhajinagar, India",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aG9zcGl0YWx8ZW58MHx8MHx8fDA%3D",
    diseases: {
      coronary_artery_disease: 120000,
      diabetes: 56000,
      covid: 27000,
    },
    rating: 4.2,
    serviceHours: "24 Hours",
    govtScheme: "Ayushman Bharat",
  },
  {
    name: "Columbia Asia Hospital",
    specialists: 12,
    distance: "Pune",
    city: "Pune",
    address: "Columbia Asia Hospital, Pune, India",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG9zcGl0YWwlMjBidWlsZGluZ3xlbnwwfHwwfHx8MA%3D%3D",
    diseases: {
      appendicitis: 45000,
      dengue_fever: 18000,
      gallbladder_removal: 65000,
      diabetes: 53000,
      covid: 28000,
    },
    rating: 4.1,
    serviceHours: "24 Hours",
    govtScheme: "No",
  },
];



// Endpoint to search hospitals by disease query parameter
app.get('/hospitals', (req, res) => {
  const disease = req.query.disease?.toLowerCase();
  if (!disease) {
    return res.status(400).json({ error: 'Disease query parameter is required' });
  }
  const results = hospitals
    .filter(hospital => hospital.diseases && hospital.diseases[disease])
    .map(hospital => ({
      name: hospital.name,
      specialists: hospital.specialists,
      distance: hospital.distance,
      city: hospital.city,
      address: hospital.address,
      image: hospital.image,
      rating: hospital.rating,
      govtScheme: hospital.govtScheme,
      serviceHours: hospital.serviceHours,
      price: hospital.diseases[disease],
      diseases: hospital.diseases,
    }));
  res.json(results);
});


app.get('/hospitals/all', (req, res) => {
  res.json(hospitals);
});


const PORT = 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
