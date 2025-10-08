import React from 'react';
import { MapPin } from 'lucide-react';

const Tours = () => {
  const tourItems = [
    {
      name: "რქაწითელი მწვანე",
      description:
        "მსუბუქი და გამაგრილებელი, ციტრუსის და ვაშლის ნოტებით.",
      price: "₾25",
      location: "კახეთი",
      image: "468783194_604168115396851_1336013474701638015_n.jpg",
    },
    {
      name: "ქისი",
      description:
        "თეთრი მშრალი ღვინო ნაზი არომატითა და ხილის ტონებით.",
      price: "₾25",
      location: "რაჭა",
      image: "481422966_662539946284753_9183460015288032508_n.jpg",
    },
    {
      name: "საფერავი როზე",
      description:
        "წითელი ღვინო ხილის არომატით და ნაზი გემოთი.",
      price: "₾25",
      location: "იმერეთი",
      image: "Screenshot_7-10-2025_01911_www.instagram.com.jpeg",
    },
  ];

  return (
    <section id="tours" className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-neutral-800 mb-4">
              ღვინოები
            </h2>
            <p className="text-lg text-neutral-600">
              ლისივაინის ბრენდირებული ღვინოები
            </p>
          </div>

          {/* Tour Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tourItems.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col"
              >
                {/* Image on the left (horizontal inside smaller card) */}
                <div className="flex flex-row items-center h-48">
                  <div className="w-1/2 h-full relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-amber-600 text-white rounded-full p-1 shadow-md">
                      <MapPin className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="w-1/2 p-4 flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-neutral-800 mb-1">
                        {item.name}
                      </h4>
                      <p className="text-sm text-neutral-600 leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-base font-bold text-amber-600">
                        {item.price}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <button className="bg-amber-600 text-white px-6 py-3 rounded-lg font-semibold text-base hover:bg-amber-700 transition-transform transform hover:scale-105">
              იხილეთ მეტი
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tours;
