// Static Sample Data
// Used as fallback when backend API is unavailable
// Matches the structure expected by components

// Import all local images from src/images
import lalibela from '../images/lalibela.jpg';
import simien from '../images/simien.jpg';
import aksum from '../images/aksum-obelisk.png';
import denakil from '../images/denakil.jpg';
import gondar from '../images/Gonder-2.jpg';
import greenFountain from '../images/green_fountain.png';
import simienTrek from '../images/simien-trek.png';

export const staticDestinations = [
  {
    _id: 'static-1',
    name: 'Lalibela',
    description: 'Explore the famous rock-hewn churches, a UNESCO World Heritage site. These 11 monolithic churches were carved out of solid rock in the 12th century and remain active places of worship.',
    image: lalibela,
    location: 'Amhara Region'
  },
  {
    _id: 'static-2',
    name: 'Simien Mountains',
    description: 'Experience breathtaking landscapes and unique wildlife in Ethiopia\'s highest mountain range. Home to the endangered Ethiopian wolf and Gelada baboon, with peaks reaching over 4,500 meters.',
    image: simien,
    location: 'Amhara Region'
  },
  {
    _id: 'static-3',
    name: 'Axum',
    description: 'Discover the ancient capital of the Aksumite Empire, one of the oldest continuously inhabited places in Africa. See the famous obelisks and the Church of St. Mary of Zion.',
    image: aksum,
    location: 'Tigray Region'
  },
  {
    _id: 'static-4',
    name: 'Danakil Depression',
    description: 'Visit one of the hottest and most inhospitable places on Earth. Witness active volcanoes, colorful salt lakes, and unique geological formations in this extreme environment.',
    image: denakil,
    location: 'Afar Region'
  },
  {
    _id: 'static-5',
    name: 'Gondar',
    description: 'Explore the "Camelot of Africa" with its impressive castles and palaces. The Royal Enclosure contains several well-preserved castles from the 17th and 18th centuries.',
    image: gondar,
    location: 'Amhara Region'
  },
  {
    _id: 'static-6',
    name: 'Blue Nile Falls',
    description: 'Witness the spectacular "Tis Abay" or "Smoking Water" falls, one of Ethiopia\'s most famous natural attractions. The falls are most impressive during the rainy season.',
    image: greenFountain,
    location: 'Amhara Region'
  }
];

export const staticPackages = [
  {
    _id: 'static-pkg-1',
    title: 'Historic North Circuit',
    duration: '10 Days',
    price: 2500,
    description: 'A comprehensive tour covering Lalibela, Gondar, Axum, and the Simien Mountains. Perfect for history enthusiasts and nature lovers.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Fasil_Ghebbi%2C_Gondar%2C_Ethiopia.jpg/800px-Fasil_Ghebbi%2C_Gondar%2C_Ethiopia.jpg'
  },
  {
    _id: 'static-pkg-2',
    title: 'Coffee Culture Tour',
    duration: '7 Days',
    price: 1800,
    description: 'Experience Ethiopia\'s rich coffee culture from farm to cup. Visit coffee plantations, learn traditional brewing methods, and taste some of the world\'s best coffee.',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80'
  },
  {
    _id: 'static-pkg-3',
    title: 'Simien Mountains Trekking',
    duration: '5 Days',
    price: 1200,
    description: 'Trek through the stunning Simien Mountains National Park. Encounter unique wildlife, camp under the stars, and enjoy breathtaking mountain views.',
    image: simienTrek
  },
  {
    _id: 'static-pkg-4',
    title: 'Danakil Adventure',
    duration: '4 Days',
    price: 1500,
    description: 'An extreme adventure to the Danakil Depression. Visit active volcanoes, colorful salt lakes, and experience one of the most unique landscapes on Earth.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Dallol-Ethiopie_%2838%29.jpg/800px-Dallol-Ethiopie_%2838%29.jpg'
  },
  {
    _id: 'static-pkg-5',
    title: 'Cultural Immersion',
    duration: '8 Days',
    price: 2000,
    description: 'Deep dive into Ethiopian culture. Visit local communities, participate in traditional ceremonies, and learn about the country\'s diverse ethnic groups.',
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80'
  },
  {
    _id: 'static-pkg-6',
    title: 'Omo Valley Discovery',
    duration: '6 Days',
    price: 1600,
    description: 'Explore the remote Omo Valley, home to diverse ethnic groups with unique traditions. Experience authentic cultural encounters and traditional ways of life.',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/The_North_Stelae_Park%2C_Axum%2C_Ethiopia_%282812686646%29.jpg/800px-The_North_Stelae_Park%2C_Axum%2C_Ethiopia_%282812686646%29.jpg'
  }
];
