export default function Home() {
  return (
    <div className="flex flex-row min-h-screen items-center justify-center bg-orange-100">
      <div className="flex flex-col w-96 bg-white rounded-3xl shadow-2xl border-4 border-red-400">
        <img
          src="https://static.vecteezy.com/system/resources/previews/001/882/528/non_2x/beautiful-landscape-pine-forest-with-mesmerizing-mountain-views-free-vector.jpg"
          alt="Beautiful landscape"
          className="w-full h-52 rounded-t-3xl order-1"
        />
        
        <div className="flex flex-col p-6 order-2">
          <h1 className="text-3xl font-bold mb-3 order-1">Red Heaven</h1>
          
          <p className="text-gray-500 mb-5 order-2">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus quia, nulla! Maiores et perferendis eaque, exercitationem praesentium nihil.
          </p>
          
          <div className="flex flex-row flex-wrap gap-2 order-3">
            <a className="flex-auto basis-auto bg-red-500 text-white px-5 py-2 rounded-full text-sm">
              #tailwind
            </a>
            <a className="flex-auto basis-auto bg-red-500 text-white px-5 py-2 rounded-full text-sm">
              #frontendeverything
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
