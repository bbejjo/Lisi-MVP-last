import React from 'react';
import { Star } from 'lucide-react';

const Menu = () => {
  const menuItems = [
    {
      name: "ნეკნები საფერავის სოუსში",
      description: "გამომცხვარი საქონლის ნეკნები, კარტოფილის პიურეს გარნირითა და საფერავის სოუსით",
      price: "₾57",
      wine: "ნეკნები საფერავის სოუსში",
      image: "515597255_752897660582314_7020224287560946625_n.jpg"
    },
    {
      name: "ხის სოკო ტაფაზე",
      description: "შემწვარი სოკო, ლავაშის ჩიფსის გარნირით",
      price: "₾28",
      wine: "ხის სოკო ტაფაზე",
      image: "542745573_18047616608654963_2495766413366236640_n.jpg"
    },
    {
      name: "აჯაფსანდალი",
      description: "აჯაფსანდალი, ჭადით და გუდის ყველით",
      price: "₾24",
      wine: "აჯაფსანდალი",
      image: "515980872_752897640582316_7904379138054914953_n.jpg"
    },
    // {
    //   name: "Mediterranean Sea Bass",
    //   description: "Herb-crusted sea bass with olive tapenade and roasted tomatoes",
    //   price: "$32",
    //   wine: "Sancerre",
    //   image: "https://images.pexels.com/photos/725997/pexels-photo-725997.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    // },
    // {
    //   name: "Duck Confit",
    //   description: "Traditional French duck confit with cherry gastrique and seasonal greens",
    //   price: "$38",
    //   wine: "Côtes du Rhône",
    //   image: "https://images.pexels.com/photos/8753880/pexels-photo-8753880.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    // },
    // {
    //   name: "Chocolate Tasting Plate",
    //   description: "Artisanal chocolate selection with seasonal fruit and gold leaf",
    //   price: "$18",
    //   wine: "Port Wine",
    //   image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop"
    // }
  ];

  return (
    <section id="menu" className="py-20 lg:py-32 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-6">
              ჩვენი მენიუ
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              საგულდაგულოდ მომზადებული კერძები გამორჩეულ ღვინოებთან ერთად დაუვიწყარი სასადილო გამოცდილების შესაქმნელად
            </p>
          </div>

          {/* Menu Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <div key={index} className="bg-neutral-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <div className="relative">
                  <img 
                    src={item.image}
                    alt={item.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Star className="w-5 h-5 text-amber-400 fill-current" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-xl font-semibold text-neutral-800">{item.name}</h4>
                    <span className="text-xl font-bold text-amber-600">{item.price}</span>
                  </div>
                  <p className="text-neutral-600 mb-4 leading-relaxed">{item.description}</p>
                  {/* <div className="border-t border-neutral-200 pt-4">
                    <p className="text-sm text-neutral-500 mb-1">Recommended Pairing:</p>
                    <p className="text-amber-700 font-medium">{item.wine}</p>
                  </div> */}
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12">
            <button className="bg-amber-600 text-neutral-50 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-colors duration-200 transform hover:scale-105">
              იხილეთ სრული მენიუ
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;