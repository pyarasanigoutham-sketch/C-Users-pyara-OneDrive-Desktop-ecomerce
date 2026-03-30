import mongoose from 'mongoose';

const uri = "mongodb+srv://gouthampyarasani:goutham22@cluster0.5s1clk4.mongodb.net/electrostore";

mongoose.connect(uri)
  .then(() => { 
    console.log('✅ MongoDB Connected with SRV!'); 
    process.exit(0); 
  })
  .catch(err => { 
    console.error('❌ Error:', err); 
    process.exit(1); 
  });
