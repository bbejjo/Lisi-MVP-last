import React from 'react';
import { Award, Heart, Users } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-neutral-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-neutral-800 mb-6">
              ლისივაინის შესახებ
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto leading-relaxed">
             კულინარიული მოგზაურობა, რომელიც აღნიშნავს დახვეწილი კერძების ხელოვნებას და გამორჩეული ღვინის შეხამებას
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
            <div>
              <img 
                src="https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Restaurant interior"
                className="w-full h-96 object-cover rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-neutral-800">ჩვენი ისტორია</h3>
              <p className="text-lg text-neutral-600 leading-relaxed">
                დასამახსოვრებელი კერძების შექმნისადმი გატაცებით დაარსებული ლისივაინი წარმოადგენს ინოვაციურ სამზარეულოსა და ზუსტად შერჩეულ ღვინოებს შორის სრულყოფილ ჰარმონიას. ჩვენი შეფ-მზარეულის ერთგულება სეზონური ინგრედიენტებისა და ტრადიციული ტექნიკის მიმართ ქმნის კერძებს, რომლებიც ხაზს უსვამენ როგორც გემოს, ასევე ხელოვნებას.
              </p>
              <p className="text-lg text-neutral-600 leading-relaxed">
                ლისივაინში ყოველი საღამო ჩვეულებრივისგან თავის დასაღწევადაა შექმნილი, სადაც განსაკუთრებული მომსახურება და დახვეწილი ელეგანტურობის ატმოსფერო ერთმანეთს ერწყმის.
              </p>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-amber-600" />
              </div>
              <h4 className="text-xl font-semibold text-neutral-800 mb-4">ხარისხით გამორჩეული</h4>
              <p className="text-neutral-600 leading-relaxed">
                ლისივაინი იცავს ყველა სტანდარტსა და წესს, როგორც სერვისში, ასევე სამზარეულოში
              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="w-8 h-8 text-amber-600" />
              </div>
              <h4 className="text-xl font-semibold text-neutral-800 mb-4">სიყვარულით მომზადებული</h4>
              <p className="text-neutral-600 leading-relaxed">
                ყველა კერძი მზადდება სიყვარულითა და დეტალებისადმი ყურადღებით, საუკეთესო სეზონური ინგრედიენტების გამოყენებით              </p>
            </div>
            <div className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-amber-600" />
              </div>
              <h4 className="text-xl font-semibold text-neutral-800 mb-4">მომხმარებელზე მორგებული გარემო</h4>
              <p className="text-neutral-600 leading-relaxed">
                ზუსტად შერჩეული ატმოსფერო, იდეალურია საოჯახო და რომანტიული ვახშმებისა და განსაკუთრებული ღონისძიებებისთვის
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;