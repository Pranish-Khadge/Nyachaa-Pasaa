import AppLayout from "../layout/AppLayout";
import Item from "../sections/Item";
import Fishing from "./Fishing";

export default function Home() {
  return (
    <>
      <div className="main">
        <AppLayout>
          <div className="main">
            <div className="content">
              <div className="title text-white">
                <h1>Welcome to, Nyachaa Pasaa</h1>
                <p className="text-3xl">Your ultimate fishing spot</p>
              </div>
            </div>

            <div className="about-content">
              <div className="sub-title p-10 text-center flex flex-col gap-10">
                <div className=" py-12 px-3 md:px-20 lg:px-30">
                  <div className="max-w-8xl mx-auto text-center">
                    <h2 className="text-3xl font-extrabold text-white mb-6">
                      Welcome to The Nyachaa Pasaa Family
                    </h2>

                    <p className="text-white leading-relaxed text-lg md:text-xl">
                      Nyachaa Pasaa , your trusted destination for all things
                      aquatic! We believe an aquarium is more than just a tank –
                      it’s a living piece of art that brings peace, beauty, and
                      life into any space.
                    </p>

                    <p className="mt-4 text-white leading-relaxed text-lg md:text-xl">
                      From vibrant freshwater fish to exotic species, from
                      elegant aquariums to top-quality accessories, we’re here
                      to help you create and care for your own underwater world.
                      With a passion for aquatic life and years of experience,
                      our team is dedicated to guiding beginners and enthusiasts
                      alike.
                    </p>

                    <p className="mt-4 text-white leading-relaxed text-lg md:text-xl">
                      Whether you’re setting up your very first tank or
                      expanding your collection, we provide expert advice,
                      healthy livestock, and premium products to make your
                      journey enjoyable and stress-free.
                    </p>

                    <p className="mt-4 text-white leading-relaxed text-lg md:text-xl">
                      At Nyachaa Pasaa , we don’t just sell aquariums – we
                      inspire a love for aquatic life. Step into our shop and
                      let us help you bring the magic of the underwater world
                      into your home.
                    </p>
                  </div>
                </div>

                <div className="image-slideshow">
                  <div className="shop-image h-80 flex justify-center align-middle"></div>
                </div>
              </div>
              <div className="item-list">
                <div className="topic p-10 text-center">
                  <h1>Our Fishes</h1>
                </div>
              </div>
            </div>
            <div className=" fishes flex justify-center">
              <div className="main max-w-[1280px]">
                <Item />
              </div>
            </div>
          </div>
        </AppLayout>
      </div>
    </>
  );
}
