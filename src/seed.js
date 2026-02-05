const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const sampleProducts = [
    {
        name: 'MacBook Pro 16"',
        description: 'Apple MacBook Pro 16-inch with M3 Pro chip',
        price: 2499.99,
        stock: 15,
        category: 'Electronics',
        imageUrl: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mbp16-spacegray-select-202301?wid=904&hei=840&fmt=jpeg&qlt=90&.v=1671304673202'
    },
    {
        name: 'iPhone 15 Pro',
        description: 'Apple iPhone 15 Pro with A17 Pro chip',
        price: 999.99,
        stock: 50,
        category: 'Electronics',
        imageUrl: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-finish-select-202309-6-1inch?wid=5120&hei=2880&fmt=webp&qlt=70&.v=1693009279096'
    },
    {
        name: 'Sony WH-1000XM5',
        description: 'Sony Noise Cancelling Headphones',
        price: 399.99,
        stock: 30,
        category: 'Audio',
        imageUrl: 'https://sony.scene7.com/is/image/sonyglobalsolutions/WH-1000XM5_B_Primary_image?$categorypdpnav$&fmt=png-alpha'
    },
    {
        name: 'Nike Air Max 270',
        description: 'Men\'s Running Shoes',
        price: 149.99,
        stock: 100,
        category: 'Fashion',
        imageUrl: 'https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/7e0c8d7c-8c8c-4c8c-8c8c-8c8c8c8c8c8c/air-max-270-mens-shoes-KkLcGX.png'
    },
    {
        name: 'Kindle Paperwhite',
        description: 'Waterproof e-reader with 6.8" display',
        price: 139.99,
        stock: 75,
        category: 'Books',
        imageUrl: 'https://m.media-amazon.com/images/I/61X+3NNeURL._AC_SL1000_.jpg'
    },
    {
        name: 'PlayStation 5',
        description: 'Sony PlayStation 5 Console',
        price: 499.99,
        stock: 20,
        category: 'Gaming',
        imageUrl: 'https://gmedia.playstation.com/is/image/SIEPDC/ps5-product-thumbnail-01-en-14sep21?$facebook$'
    },
    {
        name: 'Dell XPS 13',
        description: 'Dell XPS 13 Laptop',
        price: 1299.99,
        stock: 25,
        category: 'Electronics',
        imageUrl: 'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-13-9320/media-gallery/notebook-xps-13-9320-t-black-gallery-2.psd?fmt=pjpg&pscan=auto&scl=1&hei=402&wid=579&qlt=100,0&resMode=sharp2&size=579,402'
    },
    {
        name: 'Apple Watch Series 9',
        description: 'Apple Watch Series 9 GPS',
        price: 399.99,
        stock: 60,
        category: 'Wearables',
        imageUrl: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/watch-case-41-aluminum-midnight-nc-s9_VW_34FR+watch-face-41-aluminum-midnight-s9_VW_34FR_WF_CO?wid=750&hei=712&fmt=p-jpg&qlt=95&.v=1694509762054'
    }
];

const seedDatabase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB for seeding');
        
        // Clear existing products
        await Product.deleteMany({});
        console.log('🗑️  Cleared existing products');
        
        // Insert sample products
        await Product.insertMany(sampleProducts);
        console.log(`✅ Seeded ${sampleProducts.length} products`);
        
        // Display seeded products
        const products = await Product.find();
        console.log('\n📦 Seeded Products:');
        products.forEach(product => {
            console.log(`   - ${product.name}: $${product.price} (Stock: ${product.stock})`);
        });
        
        console.log('\n🎉 Seeding completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding error:', error);
        process.exit(1);
    }
};

seedDatabase();