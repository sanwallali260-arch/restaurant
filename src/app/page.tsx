const HomePage = () => {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold text-orange-600 mb-6">
        Welcome to TastyBites
      </h2>
      <p className="text-gray-700 mb-8 max-w-2xl mx-auto">
        Your favorite meals, freshly prepared and delivered to your doorstep.
        Taste the joy of food made with love!
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-8">
        <img
          src="lali1"
          alt="Pizza"
          className="rounded-lg shadow-lg w-72 h-48 object-cover"
        />
        <img
          src="lali2"
          alt="Burger"
          className="rounded-lg shadow-lg w-72 h-48 object-cover"
        />
      </div>
    </section>
  );
};

export default HomePage;
