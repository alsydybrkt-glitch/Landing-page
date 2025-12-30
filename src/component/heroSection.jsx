import React from "react";
const images = [
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=60",
  "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=600&auto=format&fit=crop&q=60",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=60",
];
function HeroSection() {
  return (
    <section
      id="home"
      className="app-container overflow-hidden pt-24 pb-12 sm:overflow-visible "
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 ">
        {/* left content */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="gradient-text">Artificial Intelligence</span>
            <br />
            for a smarter future
          </h1>
          <p className="text-lg text-gray-600 max-w-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Provident,
            nulla repellat iste quos labore sit. Voluptas unde aliquam corporis
            sequi tempora qui expedita, quae magnam officia nihil. Magni, alias
            quis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <a className="btn-primary" href="#">
              explore AI solution
            </a>
            <a className="btn-outline" href="#">
              {" "}
              Learn More
            </a>
          </div>
          <div className="flex items-center border-amber-200 space-x-4 pt-3">
            <div className="flex -space-x-2 ">
              {images.map((img, i) => (
                <img
                  className="avatar"
                  src={img}
                  key={i}
                  alt={`User ${i + 1}`}
                />
              ))}
            </div>
          </div>
          <p className="text-sm font-medium text-gray-600 pt-2">
            Trusted By <span className="text-primary font-bold ">+10,000</span>
            people worldwide
          </p>
        </div>
        {/* right image */}
        <div className="relative w-full h-80 md:h-[465px]">
          <img
            src="https://images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=1932&auto=format&fit=crop"
            className="w-full h-full object-cover rounded-2xl"
            alt="hero section"
          />
          <div className="absolute w-32 h-32 rounded-full bg-secondary/20 -bottom-6 -left-6 blur-xl"></div>
          <div className="absolute w-32 h-32 rounded-full bg-accent/20 -top-6 -right-6 blur-xl"></div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
