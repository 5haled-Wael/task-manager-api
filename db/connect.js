import mongoose from 'mongoose';
// TODO: check what is dns issue.
import dns from 'dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

export const connectDB = (url) => {
  return mongoose.connect(url);
};
