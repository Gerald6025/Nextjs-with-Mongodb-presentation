

export default function Home() {
  return (
    <div className=" flex justify-center items-center h-[100vh] bg-blue-900">
      <div className="border-2 px-30 py-40 bg-white border-white rounded-lg">
        <h1 className="text-4xl text-center  pb-5">Create User</h1>

        <form className="flex flex-col gap-5 ">
          <div>
            <label htmlFor="name" className="block">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="border-2  rounded-md py-1 px-2 w-100"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="border-2 rounded-md py-1 px-2 w-100"
              required
            />
          </div>
          <button className=" bg-blue-900 w-100 px-2 py-3 text-white">
            Create User
          </button>
        </form>
      </div>
    </div>
  );
}
