/**
 * Script to update product image URLs from old placeholder service to new one
 * Run this to fix 404 image errors
 */

import mongoose from 'mongoose';
import { Product } from './models/Product';

const updateProductImages = async () => {
    try {
        // Connect to MongoDB
        const mongoUri = process.env.MONGODB_URI || 'mongodb://172.17.80.1:27017/test';
        await mongoose.connect(mongoUri);
        console.log('✅ Connected to MongoDB');

        // Update all products with old placeholder URLs
        const result = await Product.updateMany(
            { imageUrl: { $regex: 'via.placeholder.com' } },
            [
                {
                    $set: {
                        imageUrl: {
                            $replaceAll: {
                                input: '$imageUrl',
                                find: 'https://via.placeholder.com/400?text=',
                                replacement: 'https://placehold.co/400x300/png?text='
                            }
                        }
                    }
                }
            ]
        );

        console.log(`✅ Updated ${result.modifiedCount} products`);

        // Verify the update
        const sampleProduct = await Product.findOne();
        console.log('Sample product image URL:', sampleProduct?.imageUrl);

        await mongoose.disconnect();
        console.log('✅ Disconnected from MongoDB');
    } catch (error) {
        console.error('❌ Error updating images:', error);
        process.exit(1);
    }
};

updateProductImages();
