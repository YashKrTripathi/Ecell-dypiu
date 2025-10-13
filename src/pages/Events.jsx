import { motion } from 'framer-motion';
import { 
  Calendar, 
  Users, 
  Star,
  Trophy
} from 'lucide-react';

const Events = () => {
  const successfulEvents = [
    {
      id: 1,
      title: 'Inceptio\'25',
      date: '19th and 20th August 2025',
      time: 'Full Day Event',
      location: 'DYPIU Campus',
      description: 'Our flagship entrepreneurship event featuring startup pitches, workshops, and networking sessions.',
      category: 'Competition',
      participants: '200+',
      image: '/INCEPTIO.png',
      featured: true,
    },
    {
      id: 2,
      title: 'Elevate\'25',
      date: '21st August 2025',
      time: 'Full Day Event',
      location: 'DYPIU Campus',
      description: 'Startup acceleration and mentorship program designed to elevate student ventures to the next level.',
      category: 'Workshop',
      participants: '150+',
      image: '/ELEVATE.jpeg',
      featured: true,
    },
    {
      id: 3,
      title: 'SIH',
      date: '23rd and 24th September 2025',
      time: '48 Hour Hackathon',
      location: 'DYPIU Campus',
      description: 'Smart India Hackathon internal competition where students solve real-world problems through innovative solutions.',
      category: 'Hackathon',
      participants: '300+',
      image: '/SIH.png',
      featured: true,
    },
  ];



  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-blue-400 mb-4 tracking-widest font-mono text-sm">// SUCCESSFUL EVENTS</p>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 font-space">
              Our <span className="text-blue-400">Events</span>
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-8 font-body">
              Discover our successful events, workshops, and competitions that have shaped the entrepreneurial journey at DYPIU
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/10 backdrop-blur-lg px-6 py-3 rounded-full">
                <span className="text-white font-semibold font-space">Competitions</span>
              </div>
              <div className="bg-white/10 backdrop-blur-lg px-6 py-3 rounded-full">
                <span className="text-white font-semibold font-space">Workshops</span>
              </div>
              <div className="bg-white/10 backdrop-blur-lg px-6 py-3 rounded-full">
                <span className="text-white font-semibold font-space">Networking</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>



      {/* Successful Events */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-blue-600 mb-4 tracking-widest font-mono text-sm font-bold">// OUR SUCCESS</p>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-space">
              Successful Events
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto font-body">
              Celebrating our achievements and the impact we've made in the entrepreneurial ecosystem
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {successfulEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${
                  event.featured ? 'ring-2 ring-purple-500' : ''
                }`}
              >
                {event.featured && (
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-center py-2">
                    <span className="font-semibold flex items-center justify-center">
                      <Star className="w-4 h-4 mr-2" />
                      Featured Event
                    </span>
                  </div>
                )}
                
                <div className="h-48 relative bg-gray-50 flex items-center justify-center overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                
                <div className="p-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm line-clamp-2">{event.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-gray-600 text-sm">
                      <Calendar className="w-4 h-4 mr-2 text-blue-600" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center text-gray-600 text-sm">
                      <Users className="w-4 h-4 mr-2 text-blue-600" />
                      <span>{event.participants} Participants</span>
                    </div>
                  </div>
                  
                  <button className="w-full bg-green-100 text-green-800 py-2 rounded-lg font-semibold hover:bg-green-200 transition-all duration-300 flex items-center justify-center shadow-lg border-2 border-green-300">
                    <Trophy className="mr-2 w-4 h-4 text-green-700" />
                    <span className="text-green-800 font-bold text-sm">Event Completed</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


    </div>
  );
};

export default Events;