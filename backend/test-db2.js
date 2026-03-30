import mongoose from 'mongoose';

const uri = "mongodb://gouthampyarasani:goutham22@ac-7q9bll4-shard-00-00.5s1clk4.mongodb.net:27017/electrostore?ssl=true&authSource=admin&directConnection=true";

mongoose.connect(uri)
  .then(() => { 
    console.log('✅ MongoDB Connected directly!'); 
    process.exit(0); 
  })
  .catch(err => { 
    console.error('❌ Error:', err); 
    process.exit(1); 
  });
