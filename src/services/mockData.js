export const mockProducts = [
  {
    id: '1',
    title: 'Echo Dot (5th Gen) | Smart speaker with Alexa',
    description: 'Our most popular smart speaker features a sleek design and improved audio for vibrant sound anywhere in your home. With Echo Dot, you can stay on track with help from Alexa, control compatible smart home devices and start routines with your motion.',
    price: 49.99,
    discount: 10,
    category: 'electronics',
    rating: 4.7,
    stock: 120,
    images: ['https://images.unsplash.com/photo-1543512214-318c7553f230?w=600'],
    reviews: [
      { user: 'John Doe', rating: 5, comment: 'Amazing sound for the size!' },
      { user: 'Jane Smith', rating: 4, comment: 'Good but sometimes misunderstands me.' }
    ]
  },
  {
    id: '2',
    title: 'Sony WH-1000XM5 Wireless Noise Canceling Headphones',
    description: 'Industry leading noise cancellation-two processors control 8 microphones for unprecedented noise cancellation. Auto NC Optimizer automatically optimizes noise canceling based on your wearing conditions and environment.',
    price: 398.00,
    discount: 15,
    category: 'electronics',
    rating: 4.8,
    stock: 45,
    images: ['https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600'],
    reviews: [
      { user: 'Mike T', rating: 5, comment: 'Best NC headphones I have ever owned.' }
    ]
  },
  {
    id: '3',
    title: 'Men\'s Classic Fit Long-Sleeve Oxford Shirt',
    description: 'A classic fit long-sleeve oxford shirt featuring a button-down collar and a patch pocket at the chest. Perfect for both casual and formal occasions.',
    price: 35.50,
    discount: 5,
    category: 'fashion',
    rating: 4.3,
    stock: 200,
    images: ['https://images.unsplash.com/photo-1596755094514-f87e32f85e2c?w=600'],
    reviews: [
      { user: 'Alex Q', rating: 4, comment: 'Fits well, material is a bit stiff though.' }
    ]
  },
  {
    id: '4',
    title: 'Ninja AF101 Air Fryer',
    description: 'Now enjoy guilt-free food. Air fry with up to 75 percent less fat than traditional frying methods. Maximize your counter space with its compact design.',
    price: 89.95,
    discount: 20,
    category: 'appliances',
    rating: 4.9,
    stock: 30,
    images: ['https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?w=600'],
    reviews: [
      { user: 'Sarah L', rating: 5, comment: 'I use it every single day. Absolute game changer.' }
    ]
  },
  {
    id: '5',
    title: 'The Great Gatsby by F. Scott Fitzgerald',
    description: 'The story of the mysteriously wealthy Jay Gatsby and his love for the beautiful Daisy Buchanan. A classic of 20th-century literature.',
    price: 15.00,
    discount: 0,
    category: 'books',
    rating: 4.6,
    stock: 500,
    images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600'],
    reviews: [
      { user: 'Lit Nerd', rating: 5, comment: 'A masterpiece that captures the Jazz Age.' }
    ]
  },
  {
    id: '6',
    title: 'Apple iPhone 15 Pro, 256GB, Natural Titanium',
    description: 'iPhone 15 Pro. Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and a more versatile Pro camera system.',
    price: 1099.00,
    discount: 0,
    category: 'mobiles',
    rating: 4.9,
    stock: 15,
    images: ['https://images.unsplash.com/photo-1695048132890-aefaeb2183e9?w=600'],
    reviews: [
      { user: 'Gadget Enthusiast', rating: 5, comment: 'Incredible camera, feels very premium.' }
    ]
  },
  {
    id: '7',
    title: 'CeraVe Hydrating Facial Cleanser',
    description: 'A gentle, hydrating facial cleanser that removes dirt and makeup without stripping the skin of its natural moisture. Contains ceramides and hyaluronic acid.',
    price: 18.99,
    discount: 10,
    category: 'beauty',
    rating: 4.7,
    stock: 300,
    images: ['https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600'],
    reviews: [
      { user: 'Skincare Guru', rating: 4, comment: 'Very gentle, great for morning cleanse.' }
    ]
  },
  {
    id: '8',
    title: 'Samsung 55-Inch 4K Smart OLED TV',
    description: 'Experience pure blacks and vibrant colors with Samsung OLED technology. Neural Quantum Processor 4K ensures the best viewing experience.',
    price: 1499.99,
    discount: 15,
    category: 'electronics',
    rating: 4.8,
    stock: 10,
    images: ['https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600'],
    reviews: [
      { user: 'Movie Buff', rating: 5, comment: 'The picture quality is simply stunning.' }
    ]
  }
];

export const getProducts = async () => {
  return new Promise((resolve) => setTimeout(() => resolve(mockProducts), 800));
};

export const getProductById = async (id) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === id);
      if (product) resolve(product);
      else reject(new Error('Product not found'));
    }, 500);
  });
};
