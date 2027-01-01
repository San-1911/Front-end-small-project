function About() {
  return (
    <div className="max-w-[90%] lg:max-w-5xl mx-auto my-10 font-roboto ">
      <div className="grid items-start grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl ">
          <img
            className="rounded-2xl w-full h-full border border-gray-300"
            src="./public/about.jpg"
            alt="about"
          />
        </div>
        <div className="bg-gray-50 p-3 rounded-2xl">
          <h1 className="font-bold text-4xl mb-5">Our Story</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum aut
            in ipsam officia ratione sit ut, enim aliquid, error optio incidunt
            eligendi illum architecto iste commodi hic temporibus velit rem
            tempora voluptatem accusantium nihil modi quasi! Adipisci voluptatum
            eveniet perferendis non dolorem incidunt quos ut doloribus, officia
            quaerat explicabo iste consequatur! Quo quis eius ipsum quasi est
            aliquam dignissimos optio. Nulla dolores, alias enim omnis tempore
            reiciendis dolor dolore praesentium, inventore impedit tenetur quod
            sunt nam eum, voluptas optio libero.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
